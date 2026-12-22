import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync, readdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { services, extras, estimateFor, money } from '../src/prices.js';
import { durations, shot } from '../src/studio/camera.js';
import { pages, origin } from '../src/routes.js';

const dist = new URL('../dist/public/',import.meta.url);
const read = name => readFileSync(new URL(name,dist));
const html = read('index.html').toString();

test('all seven published sedan and truck price pairs', () => {
  const prices = [[75,100],[175,225],[125,175],[350,450],[600,800],[500,650],[950,1200]];
  assert.equal(services.length, prices.length);
  prices.forEach((pair,id) => pair.forEach((price,v) => {
    assert.equal(estimateFor(id,v,[]),price,services[id][0]);
  }));
});

test('only compatible add-ons affect the starting price', () => {
  const allowed = [[0,3],[1,3],[3],[3],[3],[2,3],[2,3]];
  const costs = [[50,75],[75,100],[250,350],[125,125]];
  assert.deepEqual(extras.map(item=>item[1]),costs);
  for (const [id,keys] of allowed.entries()) {
    for (const v of [0,1]) {
      for (let mask=0;mask<16;mask++) {
        const selected=new Set([0,1,2,3].filter(k=>mask & (1<<k)));
        const correct=keys.filter(k=>selected.has(k)).reduce((sum,k)=>sum+costs[k][v],services[id][1][v]);
        assert.equal(estimateFor(id,v,selected),correct);
      }
    }
  }
  assert.equal(money(estimateFor(6,1,[2,3])),'$1,675');
});

test('six camera shots match the nineteen-second film and package previews', () => {
  assert.equal(durations.length,6);
  assert.equal(durations.reduce((a,b)=>a+b),19);
  for (let stage=0;stage<6;stage++) {
    for(const time of [0,.5,1]) {
      const state=shot(stage,time);
      assert.ok(Object.values(state).flat().every(Number.isFinite));
      assert.equal(state.tool[3],stage===3?1:stage===4?2:0);
    }
  }
  for (const service of services) {
    const [, , , ,chapters,cover]=service;
    assert.ok(chapters.includes(cover));
    assert.ok(chapters.every(n=>durations[n]>0));
  }
  assert.deepEqual(services[1][4],[3]);
});

test('Ferrari, floor texture, vacuum nozzle and polisher datasets are complete', () => {
  const mesh=gunzipSync(read('media/italia.dat'));
  const vertices=mesh.readUInt32LE(),indices=mesh.readUInt32LE(4),opaque=mesh.readUInt32LE(8);
  assert.ok(vertices>300000 && indices>1000000 && opaque<=indices);
  assert.equal(16+12*vertices+4*indices,mesh.length);
  assert.equal(gunzipSync(read('media/grain.dat')).length,512*512*4);
  for (const tool of ['nozzle','rotary']) {
    const size=gunzipSync(read('media/'+tool+'.dat')).length;
    assert.ok(size>0 && size%84===0);
  }
  const bundle=readdirSync(new URL('assets/',dist)).find(f=>/^engine-.*\.js$/.test(f));
  const renderer=read('assets/'+bundle).toString();
  for(const shader of ['car.frag','car.vert','common.glsl','light.frag','screen.vert','spray.frag','spray.vert','studio.frag']) {
    assert.ok(renderer.includes(shader),shader);
  }
});

test('36 rotation views, six stage images, real photos and both films are available', () => {
  const photos=['before','gtr','chevy','aircraft','rig'];
  for(let i=0;i<6;i++) photos.push('s'+i);
  for(let i=1;i<36;i++) photos.push('spin/'+i);
  for(const name of photos) {
    const image=read('media/'+name+'.webp');
    assert.equal(image.toString('ascii',8,12),'WEBP');
    assert.equal(image.readUInt32LE(4)+8,image.length);
  }
  for(const ext of ['mp4','webm']) assert.ok(read('media/process.'+ext).length>9000000);
});

test('all four routes have working social metadata, local resources, and sitemap entries', () => {
  const sitemap=read('sitemap.xml').toString();
  for(const path of Object.keys(pages)) {
    const page=read((path==='/'?'':path.slice(1)+'/')+'index.html').toString();
    assert.ok(page.includes('rel="canonical" href="'+origin+path+'"'));
    assert.ok(page.includes('property="og:url" content="'+origin+path+'"'));
    assert.ok(sitemap.includes('<loc>'+origin+path+'</loc>'));
    for(const [,asset] of page.matchAll(/(?:src|href)="\/((?:assets|media)\/[^"]+)"/g)) assert.ok(read(asset).length,asset);
  }
});

test('no form submissions, direct contact, model attribution and font licenses', () => {
  assert.doesNotMatch(html,/<form\b|contact form|type="submit"/i);
  assert.match(html,/href="tel:\+19517516962"/);
  assert.match(html,/href="sms:\+19517516962"/);
  assert.match(html,/vicent091036/);
  assert.match(html,/creativecommons\.org\/licenses\/by\/4\.0/);
  for(const font of ['anton','manrope']) assert.match(read('media/'+font+'-0.txt').toString(),/OPEN FONT LICENSE/i);
});
