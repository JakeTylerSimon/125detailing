import { shot, durations } from './studio/camera.js';
import { origin as siteOrigin, pages } from './routes.js';
import { services, extras, vehicles, money, estimateFor } from './prices.js';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const icon=id=>`<svg viewBox="0 0 32 32" aria-hidden="true"><use href="#${id}"/></svg>`;
const small=matchMedia('(max-width:900px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
const hero=$('#top'),scene=$('#scene'),still=$('#poster'),movie=$('#movie'),canvas=$('#car'),drag=$('#drag');
const reset=$('#reset'),rotate=$('#rotate'),split=$('#split'),comparison=$('#comparison'),slider=$('#comparison input');
const chapters=[
  ['Arrival','First','look.','A walk around the car reveals road grime, brake dust and the areas that need extra attention.'],
  ['Foam wash','Foam','wash.','Foam loosens surface dirt before a careful hand wash. Wheels and tires get their own pass.'],
  ['Rinse','Clean','rinse.','A thorough rinse carries away loosened grime and soap, leaving the surface ready for drying.'],
  ['Interior','Inside','out.','Vacuuming lifts loose dirt from the seats and seams. A full interior detail also covers crevices, plastics, leather and glass.'],
  ['Polish','Paint','polish.','Machine polishing helps reduce light swirls and restore gloss. Deeper defects may call for a two-step correction.'],
  ['Reveal','Final','reveal.','Check the paint under the light. Compare the finish with the car as it arrived, or rotate it for a closer look.']
];
const allScenes=[0,1,2,3,4,5];
const poster=i=>'/media/s'+i+'.webp';
const offsets=durations.map((_,i)=>durations.slice(0,i).reduce((s,d)=>s+d,0));
$('#steps').innerHTML=chapters.map(([name],i)=>`<button aria-pressed="${i===5}">${icon('stage'+i)}${name}</button>`).join('');
const foam=$('#steps button:nth-child(2)');
function labels(){foam.lastChild.textContent=small.matches?'Foam':'Foam wash'}
small.addEventListener('change',labels);labels();
const steps=all('#steps button'),watch=$('#watch'),intro=$('#copy').innerHTML;
let st=5,progress=1,angle=0,elevation=0,engine,queue=[],motion=false,frame=0,drawId=0,origin=0;
let mode='intro',backend='still',tourName='',dragging=false,allowMovie=true;
function changeCopy(title,em,tag,desc){
  if(title){
    $('#tag').textContent=tag;
    $('#headline').innerHTML=title+'<br><em>'+em+'</em>';
    $('#lead').textContent=desc;
  }else $('#copy').innerHTML=intro;
  const c=$('#copy');c.classList.remove('changing');void c.offsetWidth;c.classList.add('changing');
}
function showState(){
  const comparing=mode==='compare', angled=Math.abs(angle)>.005||Math.abs(elevation)>.005;
  hero.classList.toggle('close-up',!comparing&&(st===3||st===4));
  drag.hidden=comparing||(!engine&&(st!==5||motion));
  rotate.hidden=drag.hidden||angled;
  reset.hidden=!angled||comparing;
  comparison.hidden=!comparing;
  split.setAttribute('aria-pressed',comparing);
  $('#split span').textContent=comparing?'Exit comparison':'Before / After';
  $('#watch b').textContent=motion?'Pause':mode==='tour'&&progress<1?'Resume':mode==='tour'&&queue.length?'Continue':'Watch the Process';
  $('#watch use').setAttribute('href',motion?'#pause':'#play');
  $('#priceJump').textContent=tourName?'Back to Estimate':'View Pricing';
  steps.forEach((b,i)=>{
    b.setAttribute('aria-pressed',!comparing&&st===i);
    b.style.setProperty('--progress',!comparing&&st===i?Math.max(3,progress*100)+'%':'0%');
  });
}
function source(x){
  scene.classList.toggle('live',x==='live');scene.classList.toggle('video',x==='video');
}
function invalidate(){
  cancelAnimationFrame(drawId);
  drawId=requestAnimationFrame(paint);
}
function paint(){
  if(mode==='compare')return;
  drag.setAttribute('aria-valuenow',Math.round(angle*180/Math.PI));
  if(!engine){
    if(st===5) {
      const k=((Math.round(angle*18/Math.PI)%36)+36)%36;
      still.src=k?'/media/spin/'+k+'.webp':poster(5);
      source('still');
    }
    return;
  }
  const moving=dragging||motion;
  const max=engine.soft&&moving?760:moving?1440:2000;
  const w=Math.round(Math.min(max,canvas.clientWidth*Math.min(2,devicePixelRatio||1)));
  const h=Math.round(w*9/16);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  engine.draw(shot(st,progress,angle,elevation,16/9,false));
  source('live');
}
function pause(){
  motion=false;cancelAnimationFrame(frame);movie.pause();showState();
}
function resetPose(){
  angle=0;elevation=0;drag.setAttribute('aria-valuenow','0');
}
function home(){
  cancelAnimationFrame(drawId);
  pause();mode='intro';tourName='';st=5;progress=1;queue=[];resetPose();source('still');still.src=poster(5);
  still.alt='A silver Ferrari in the 125 Detailing studio';changeCopy();showState();
}
function runFrame(now){
  if(!motion)return;
  let elapsed=(now-origin)/1000;
  if(backend==='video'){
    if(movie.readyState>=2&&!movie.seeking){
      source('video');
      elapsed=movie.currentTime-offsets[st];
      if(!movie.ended) origin=now-elapsed*1000;
    }else if(elapsed<progress*durations[st]+2.8){
      frame=requestAnimationFrame(runFrame);return;
    }else{
      backend=engine?'live':'still';movie.pause();origin=now-progress*durations[st]*1000;
      elapsed=progress*durations[st];
    }
  }
  progress=clamp(elapsed/durations[st],0,1);
  if(backend==='live')paint();
  steps[st].style.setProperty('--progress',Math.max(3,progress*100)+'%');
  if(progress>=1||(backend==='video'&&(elapsed>durations[st]-.049||movie.ended))){
    progress=1;
    if(queue.length){advance();return}
    pause();
    if(backend==='live')paint();
    if(st===5){source('still');still.src=poster(5)}
    return;
  }
  frame=requestAnimationFrame(runFrame);
}
function run(){
  cancelAnimationFrame(frame);
  motion=true;showState();
  origin=performance.now()-progress*durations[st]*1000;
  backend=engine&&(!engine.soft||angle||elevation||!allowMovie)?'live':allowMovie&&(movie.canPlayType('video/webm')||movie.canPlayType('video/mp4'))?'video':engine?'live':'still';
  if(backend==='video'){
    const to=offsets[st]+progress*durations[st];
    if(Math.abs(movie.currentTime-to)>.07||movie.paused)movie.currentTime=to;
    movie.play().catch(err=>{
      if(err.name==='AbortError'||!motion||backend!=='video')return;
      allowMovie=false;run();
    });
  }
  frame=requestAnimationFrame(runFrame);
}
function serviceNote(stage,standard){
  if(!tourName)return standard;
  if(stage===0)return 'Josh inspects the finish and confirms the quote before work begins. The model shows the process on a demonstration car.';
  if(stage===2&&id===0&&chosen.has(0))return 'Your clay bar add-on targets bonded contaminants left behind by the maintenance wash.';
  if(stage===2&&id>=2)return 'After the wash, iron and clay decontamination lift bonded particles from the paint.';
  if(stage===3&&id===0)return 'A light vacuum and wipe-down freshen up the cabin. Choose an interior detail for a deeper clean.';
  if(stage===3&&id===1&&chosen.has(1))return 'After vacuuming, your extraction add-on covers shampooing and extracting carpets, mats and cloth seats.';
  if(stage===4)return id===4||chosen.has(2)?'A cutting compound targets deeper defects. A second, finer polish brings back the gloss.':'One machine polishing pass targets light swirls and refines the gloss before protection.';
  if(stage===5&&id>=5)return 'After polishing and panel preparation, the paint receives a '+(id===5?'one-year':'seven-year')+' ceramic coating. Longevity depends on use and care.';
  if(stage===5&&id>=2)return 'A paint sealant protects the clean finish. Rotate the model to inspect the reflections from different angles.';
  if(stage===5&&id===0)return 'Hand wash, wheels, tires, glass and a light interior clean. A simple way to keep up with regular driving.';
  return standard;
}
function advance(){
  cancelAnimationFrame(drawId);
  const prev=st;
  st=queue.shift();progress=0;resetPose();mode='tour';
  const [label,title,em,desc]=chapters[st];
  const note=serviceNote(st,desc);
  changeCopy(title,em,tourName||'The detailing process',note);
  if(!motion||Math.abs(st-prev)!==1||st>2){
    source('still');
    scene.classList.remove('cut');void scene.offsetWidth;scene.classList.add('cut');
  }
  still.src=poster(st);
  still.alt=label+' stage of a 3D mobile detailing demonstration';
  run();
}
function start(seq,name=''){
  if(window.scrollY>15)window.scrollTo({top:0,behavior:'instant'});
  pause();tourName=name;queue=seq.slice();advance();
}
watch.onclick=()=>{
  if(motion)pause();
  else if(mode==='tour'&&progress<1)run();
  else if(mode==='tour'&&queue.length)advance();
  else start(allScenes);
};
steps.forEach((b,i)=>b.onclick=()=>{
  if(i===st&&motion){pause();return}
  start([i]);
});
function positionWipe(){
  comparison.style.setProperty('--pos',slider.value+'%');
  slider.setAttribute('aria-valuetext',Math.round((slider.value-slider.min)*100/(slider.max-slider.min))+'% before');
}
function wipeBounds(){
  slider.min=small.matches?3:37;slider.max=small.matches?97:99;slider.value=small.matches?50:68;positionWipe();
}
slider.oninput=positionWipe;
split.onclick=()=>{
  if(mode==='compare'){home();return}
  if(window.scrollY>15)window.scrollTo({top:0,behavior:'instant'});
  home();mode='compare';wipeBounds();
  changeCopy('Before','& after.','Compare the finish','Drag the divider to see how the same car looks under the same lights, before and after detailing.');
  showState();
};
let point=null;
function shift(x,y){
  if(motion)pause();
  const close=st===3||st===4;
  angle+=x;
  if(close)angle=clamp(angle,-.41,.43);
  else if(Math.abs(angle)>Math.PI)angle-=Math.sign(angle)*2*Math.PI;
  elevation=engine?clamp(elevation+y,close?-.55:-.69,close?.7:2.65):0;
  showState();invalidate();
}
drag.onpointerdown=e=>{
  if(e.button!==0)return;
  if(!engine&&st===5&&!drag.dataset.loaded){
    drag.dataset.loaded='true';
    for(let k=1;k<36;k++){const image=new Image();image.src='/media/spin/'+k+'.webp'}
  }
  drag.setPointerCapture(e.pointerId);point=[e.clientX,e.clientY];dragging=true;
};
drag.onpointermove=e=>{
  if(!point||!dragging)return;
  shift((e.clientX-point[0])/drag.clientWidth*4.7,(e.clientY-point[1])*.009);
  point=[e.clientX,e.clientY];
};
drag.onlostpointercapture=()=>{point=null;dragging=false;invalidate()};
drag.onkeydown=e=>{
  if(e.key==='Home'){reset.click();return}
  if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  shift(e.key==='ArrowRight'?.22:e.key==='ArrowLeft'?-.22:0,e.key==='ArrowUp'?.15:e.key==='ArrowDown'?-.15:0);
};
reset.onclick=()=>{resetPose();showState();invalidate()};
window.addEventListener('resize',()=>{
  if(mode==='compare')wipeBounds();
  else if(scene.classList.contains('live'))invalidate();
});
canvas.onwebglcontextlost=e=>{e.preventDefault();engine=undefined;source('still');showState();if(motion)run()};
async function warmup(){
  try{
    const { studio } = await import('./studio/engine.js');
    engine=await studio(canvas);showState();
    if(engine && !motion && mode !== 'compare' && (angle || elevation))invalidate();
    if(engine&&!engine.soft&&mode==='intro'&&Math.abs(angle)<.001&&!reduce.matches&&window.scrollY<80){
      const begin=performance.now();
      function settle(now){
        if(mode!=='intro'||dragging||Math.abs(angle)>.005||window.scrollY>innerHeight)return;
        const t=clamp((now-begin)/2800,0,1);
        const width=Math.round(Math.min(1680,canvas.clientWidth*devicePixelRatio));
        if(canvas.width!==width){canvas.width=width;canvas.height=Math.round(width*9/16)}
        engine.draw(shot(5,.815+t*.185));source('live');
        if(t<1)requestAnimationFrame(settle);else paint();
      }
      requestAnimationFrame(settle);
    }
  }catch(e){console.info('Using the pre-rendered studio.',e.message)}
}
showState();
// A direct visit to pricing or contact should not download the full model.
if (!navigator.connection?.saveData) {
  const nearHero = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    nearHero.disconnect();
    setTimeout(warmup, 620);
  });
  nearHero.observe(hero);
}
new IntersectionObserver(records=>{if(!records[0].isIntersecting&&motion)pause()}).observe(hero);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&motion)pause()});

let vehicle=0,id=0,chosen=new Set(),estimate=0;
function updateAmount(){
  estimate=estimateFor(id,vehicle,chosen);
  $('#total').textContent=money(estimate);
  $('#what').textContent=services[id][3].replace('one-step polish',chosen.has(2)?'two-step correction':'one-step polish');
}
function build(){
  const current=services[id];
  all('#vehicle button').forEach((el,k)=>el.setAttribute('aria-pressed',k===vehicle));
  $('#packages').innerHTML=services.map(([title,prices,line],k)=>`<button class="package" aria-pressed="${k===id}" data-index="${k}"><i></i><strong>${title}<small>${line}</small></strong><span>${money(prices[vehicle])}</span></button>`).join('');
  $('#type').textContent=vehicles[vehicle]+' detail';
  $('#service').textContent=current[0];
  $('#preview-img').src=poster(current[5]);
  $('#extras').innerHTML='<div class="addon-title">Optional add-ons</div>'+extras.map(([name,prices,ok,text],k)=>ok(id)?`<label class="addon"><input type="checkbox" value="${k}" ${chosen.has(k)?'checked':''}><div>${name}<small>${text}</small></div><span>+${money(prices[vehicle])}</span></label>`:'').join('');
  updateAmount();
}
all('#vehicle button').forEach((el,k)=>el.onclick=()=>{vehicle=k;build()});
$('#packages').onclick=ev=>{
  const trigger=ev.target.closest('button');
  if(!trigger)return;
  id=Number(trigger.dataset.index);
  chosen=new Set([...chosen].filter(k=>extras[k][2](id)));
  build();
  all('.package')[id].focus({preventScroll:true});
  if(small.matches) $('.receipt').scrollIntoView({block:'start'});
};
$('#extras').onchange=ev=>{
  const k=Number(ev.target.value);
  if(ev.target.checked)chosen.add(k);else chosen.delete(k);
  updateAmount();
};
$('#priceJump').onclick=e=>{
  if(!tourName)return;
  e.preventDefault();pause();history.pushState(null,'','#pricing');
  $('.receipt').scrollIntoView({block:'start'});
};
$('#preview').onclick=()=>{
  history.pushState(null,'','#top');
  window.scrollTo({top:0,behavior:'instant'});
  start(services[id][4],services[id][0]);
  watch.focus({preventScroll:true});
};
build();
const booking=$('#booking'),clip=$('#clip'),draft=$('#draft');
function openBooking(){
  if(motion)pause();
  const pack=services[id][0],addons=[...chosen].map(k=>extras[k][0]);
  const message=`Hi Josh, I'd like to request a ${pack.toLowerCase()} for a ${vehicles[vehicle].toLowerCase()}${addons.length?' with '+addons.join(' and ').toLowerCase():''}. My starting estimate is ${money(estimate)}. Can we confirm a quote and availability?`;
  $('#summary').innerHTML=`<strong>${pack} · ${vehicles[vehicle]}</strong><br>${addons.length?addons.join(' · ')+'<br>':''}Starting at <strong>${money(estimate)}</strong>`;
  $('#sms').href='sms:+19517516962'+(/iPad|iPhone|iPod/.test(navigator.userAgent)?'&':'?')+'body='+encodeURIComponent(message);
  draft.value=message;draft.hidden=true;clip.textContent='Copy request';booking.showModal();
}
clip.onclick=async()=>{
  try{await navigator.clipboard.writeText(draft.value);clip.textContent='Request copied'}
  catch{draft.hidden=false;draft.select();clip.textContent='Select request'}
};
$('#revise').onclick=()=>{booking.close();location.hash='pricing';$('#pricing').scrollIntoView()};
all('.book,.quote').forEach(b=>b.onclick=openBooking);
const photos=[['gtr','Nissan GT-R','Paint correction and ceramic coating'],['chevy','1957 Chevrolet Bel Air','Full auto spa'],['aircraft','Cirrus SR Series','Aircraft detailing']];
const lightbox=$('#lightbox');
$('#gallery').innerHTML=photos.map(([src,title,service])=>`<button aria-label="View ${title}"><div class="photo"><img loading="lazy" src="/media/${src}.webp" alt="${title}"><svg><use href="#expand"/></svg></div><h3>${title}</h3><p>${service}</p></button>`).join('');
all('#gallery button').forEach((item,k)=>item.onclick=()=>{
  const [src,title,service]=photos[k];
  $('#lightbox img').src='/media/'+src+'.webp';$('#lightbox img').alt=title;
  $('#lightbox h3').textContent=title;$('#lightbox p').textContent=service;
  lightbox.showModal();
});
all('dialog').forEach(el=>{
  el.querySelector('.close').onclick=()=>el.close();
  el.addEventListener('click',ev=>{
    const rect=el.getBoundingClientRect();
    if(ev.target===el&&(ev.clientX<rect.left||ev.clientX>rect.right||ev.clientY<rect.top||ev.clientY>rect.bottom))el.close();
  });
});
const menu=$('.menu'),bar=$('.bar');
function setMenu(open=false){bar.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>setMenu(!bar.classList.contains('open'));
document.addEventListener('click',ev=>{if(!menu.contains(ev.target))setMenu()});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')setMenu()});
all('.home').forEach(link=>link.onclick=home);
function navigation(){document.body.classList.toggle('scrolled',scrollY>12)}
window.addEventListener('scroll',navigation,{passive:true});navigation();

// Replit may return the root HTML for an extensionless URL.
const path=location.pathname.replace(/\/(?:index\.html)?$/, '') || '/';
const route=Object.hasOwn(pages,path) ? path : '/';
const [title,description]=pages[route];
document.title=title;
for (const [selector,attr,value] of [
  ['meta[name="description"]','content',description],
  ['link[rel="canonical"]','href',siteOrigin+route],
  ['meta[property="og:url"]','content',siteOrigin+route],
  ['meta[property="og:title"]','content',title],
  ['meta[property="og:description"]','content',description]
]) $(selector)?.setAttribute(attr,value);
$('#card').onclick=ev=>{
  const card=ev.currentTarget;
  card.setAttribute('aria-pressed',card.getAttribute('aria-pressed')!=='true');
};
$('#contact').hidden=route!=='/contact' && location.hash!=='#contact';
$('#aboutMore').hidden=route!=='/about';
if(route!=='/' && !location.hash){
  const section=document.getElementById(route.slice(1));
  section?.scrollIntoView({behavior:'instant'});
  navigation();
}
