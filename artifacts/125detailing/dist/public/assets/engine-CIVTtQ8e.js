const ne=`in vec3 world;
in vec3 normal;
in float ao;
flat in int mat;
out vec4 frag;
// Strip-box studio with a silk ceiling, flagged walls and a cool horizon
vec3 studio(vec3 R,vec3 p,float rough){
 float y=R.y;
 vec3 col=vec3(.022,.029,.045);
 float d=.018+rough*.23;
 vec2 top=p.xz+R.xz*(3.35-p.y)/max(.001,y);
 float zen=smoothstep(.08,.63,y);
 float g=length((top-vec2(.95,.4))*vec2(.19,.12));
 col+=mix(vec3(.18,.24,.31),vec3(.98,1.02,1.09),sat(1.23-g))*zen;
 float silk=gate(top.x,-2.1,.86,d*5.)*gate(top.y,-4.6,4.,d*7.);
 col+=vec3(1.03,1.16,1.27)*silk*zen;
 col+=lamp*2.09*gate(abs(top.x),2.48,2.71,d*3.)*gate(top.y,-4.9,4.8,d*4.)*zen;
 col+=lamp*2.2*gate(abs(top.y+.2),4.9,5.2,d*6.)*zen;
 float horizon=gate(y,.08,.31,d*2.)*smoothstep(-.4,.65,R.z);
 col+=ice*horizon*1.05;
 float strip=gate(y,.338,.405,d)*smoothstep(-.12,.52,R.x);
 strip+=gate(y,.24,.30,d)*smoothstep(.0,.5,-R.x)*gate(R.z,-.25,1.,.1);
 strip+=gate(y,.04,.067,d*.53)*gate(R.z,.05,1.,.1);
 float flash=gate(R.x,-.84,-.67,d)*gate(R.z,-.95,-.15,.1)*gate(y,-.11,.4,d);
 col+=vec3(.89,.93,1.)*(strip*2.3+flash*1.6);
 col+=vec3(.10,.36,.98)*gate(y,-.08,.14,.09)*smoothstep(.1,1.,R.x);
 col+=vec3(.13,.16,.21)*(1.-smoothstep(-.28,0.,y))*(.27+.73*pow(abs(R.x),2.));
 return col;
}
float bead(vec2 uv){
 vec2 o=fract(uv)-.5;
 vec2 x=tex(floor(uv)/512.).rg;
 o+=(x-.5)*.95;
 return (1.-smoothstep(.035,.16,length(o)))*step(.55,x.y);
}
void main(){
 vec3 p=world;
 vec3 n=normalize(normal);
 vec3 E=eye;if(mirror>.5)E.y=-E.y;
 vec3 v=normalize(E-p);
 float facing=abs(dot(n,v));
 if(dot(n,v)<0.)n=-n;
 vec3 r=reflect(-v,n);
 float fr=pow(1.-facing,3.6);
 float amb=clamp(ao*1.17,0.,1.);
 float up=sat(n.y*.65+.38);
 float key=sat(dot(n,normalize(vec3(-.35,1.,.45))));
 vec3 c;
 float alpha=1.;
 bool cabin=(mat==6||mat==11||mat==0||mat==12||mat==7||mat==13)&&abs(p.x)<.9&&p.z> -1.2&&p.z<.65;
 vec2 uv=vec2(p.x+p.y*.42,p.z+p.y*.88);
 float rough=mat==14?.02:mat==9?.01:.22;
 vec3 env=studio(r,p,rough);
 vec3 light=(.07+.58*up+.25*key)*lamp;
 if(mat>=27&&job.w>.01) discard;
 if(mat==14||mat==27){
   vec3 base=vec3(.396,.447,.528);
   float flake=tex(uv*2.4).r;
   c=base*(.12+.38*up+.22*sat(dot(n,normalize(vec3(-.5,.66,-.14)))))*(.23+.77*amb);
   c+=base*(.06+up*.06)*pow(1.-facing,1.6);
   c+=env*(.19+.26*fr)*(.09+.91*amb);
   c*=.966+.073*flake;
   float across=sin(p.z*2.+clock*.39);
   c+=vec3(.006,.056,.16)*sat(r.x+.19)*smoothstep(.21,.64,p.y);
   c+=gate(r.y,.22+across*.02,.25+across*.02,.043)*gate(r.x,-1.,-.41,.17)*vec3(.03,.12,.44);
   c+=vec3(.12,.16,.21)*pow(sat(dot(r,normalize(vec3(.68,.22,.50)))),35.);
   c=mix(c,vec3(.96,.97,1.),smoothstep(.86,1.87,c.r)*.52);
 }else if(mat==28){
   c=vec3(.025,.034,.055)+env*(.113+.15*fr);
 }else if(mat==9){
   bool lenscover=abs(p.x)>.57&&p.z< -1.32;
   c=vec3(.005,.015,.025)+env*(.104+.15*fr);
   alpha=lenscover?.19:mix(.86+.11*fr,.12,job.w);
 }else if(mat==4||mat==5){
   c=mat==4?vec3(1.55,1.67,1.85):mix(vec3(.98,1.11,1.34),vec3(.91,.30,.01),step(-1.,p.z));
   c*=.2+.80*processFX.w;
 }else if(mat==1){
   c=vec3(.67,.023,.014)*(.45+.8*up)+.23*env;
 }else if(mat==16){
   c=vec3(.98,.60,.025)*(.65+up*.45)+.12*env;
 }else if(mat==17||mat==10||mat==3){
   c=vec3(.067,.084,.11)+(.15+.23*up)*lamp;
   c+=env*(mat==10?.62:.50);
   c*=.2+.80*amb;
   if(mat==17)c*=.66;
 }else if(mat==18){
   c=vec3(.19,.21,.24)*(.3+.68*amb)+env*.093;
   if(abs(n.x)<.58)c*=vec3(2.5,.28,.16);
 }else if(mat==8){
   c=vec3(.101,.113,.124)*(.52+.54*amb)+.056*env+.025*up;
   float centerZ=p.z>0.?1.496:-1.156;
   vec2 side=vec2(p.y-.357,p.z-centerZ);
   float t=length(side);
   c*=.72+.32*smoothstep(.1,.99,tex(uv*2.).x);
   if(abs(n.x)>.7)c+=.022*sin(t*930.)+.015*cos(t*442.);
   else c*=.74+.21*sin(p.x*390.+sin(atan(side.y,side.x)*130.));
 }else if(mat==19){
   c=vec3(.026,.034,.05)+.066*up+.037*env;
   c*=.44+.54*step(.41,length(fract(p.xy*105.)-.5));
 }else{
   c=vec3(.078,.094,.12)*(.3+.9*up)+env*.072;
   if(mat==2)c*=1.45;
   if(mat==13)c*=.66;
   if(mat==12)c*=.72+.42*step(.5,fract(dot(uv,vec2(137.,167.))));
   if(mat==0)c=vec3(.47,.033,.018)*(.48+.7*up)+.08*env;
   if(mat==6)c=vec3(.185,.184,.19)*(.58+.5*up)+env*.07;
   if(mat==11)c=vec3(.12)*(.67+tex(uv*1.8).r);
   c*=.23+.77*amb;
 }
 if(cabin){
    float local=1.-smoothstep(.1,.89,distance(p,vec3(.2,.84,-.37)));
    c=(c+job.w*(vec3(.15,.155,.164)*(up*.82+.26)*(.48+.52*amb)))*(1.+local*.62*job.w);
    float grit=tex(uv*2.8).r;
    c+=(grit-.5)*(.025+.11*job.w);
    if(mat==6||mat==11||mat==13){
       float dirt=sat(smoothstep(.69,.83,tex(uv*1.36).r)*.75+.16*tex(uv*2.).g+.74*bead(uv*94.));
       float left=smoothstep(processFX.y-.08,processFX.y+.075,p.z);
       c=mix(c,vec3(.81,.654,.43),dirt*left*job.w);
    }
 }
 if((job.x>0.||job.y>0.||processFX.x>0.)&&!cabin&&(mat<=20||mat>=27)){
    vec2 zone=uv+vec2(1.2,p.x*.3);
    vec4 f=tex(zone*.66);
    float edge=p.z+f.g*.18+f.r*.04;
    float clean=smoothstep(mix(-2.7,2.7,processFX.x)-.12,mix(-2.7,2.7,processFX.x)+.17,edge);
    float dirt=sat(.12+.52*(1.-smoothstep(.15,1.15,p.y))+f.z*.30+(f.x-.5)*.65+.32*smoothstep(.63,.81,f.y));
    float splat=smoothstep(.66,.81,tex(uv*.41).r)*.41;
    c=mix(c,vec3(.42,.33,.24)*(.68+f.r*.52)*(.6+.54*amb),sat(dirt+splat)*job.x*clean*.94);
    vec4 l=tex(vec2(zone.x+zone.y*.23,zone.y*.32+clock*.039)*.72);
    float foam=1.-smoothstep(-.3,.31,p.z-f.z*.31-l.g*.47+3.2-job.y*6.1);
    vec3 suds=vec3(.88,.947,1.)*(.85+.2*up+(.40*f.r+.20*l.g+.13*f.z-.35))*(.47+.55*amb);
    if(foam>.02&&mat==9)alpha=max(alpha,foam*clean);
    c=mix(c,suds,.975*foam*clean);
    c+=lamp*bead(zone*82.)*(1.-clean)*.61;
 }
 if(job.z>0.&&mat==14){
   float shine=exp(-sq((p.z-tool.z+(p.x-tool.x)*.58)*6.));
   c+=shine*ice*job.z*.45+env*job.z*.064;
 }
 if(mat>=21&&mat<=26){
   c=vec3(.06,.072,.093)+light*.16+env*.08;
   if(mat==22)c=vec3(.04,.28,.87)*(.42+up)+.1*env;
   if(mat==23)c=vec3(.83,.88,.96)*(.57+.52*up);
   if(mat==24)c=vec3(.26)+env*.34;
   if(mat==25)c=vec3(1.,.44,.062)*(.76+.25*up+.153*sin(atan(p.z-tool.z,p.x-tool.x)*12.+clock*52.));
   if(mat==26)c=ice;
 }
 if(mat<=20&&tool.w>.5)c*=1.-.48*(1.-smoothstep(.02,.21,distance(p,tool.xyz)));
 frag=vec4(min(c,vec3(1.)),alpha);
}
`,te=`layout(location=0) in vec3 point;
layout(location=1) in vec4 packedSurface;
layout(location=2) in float occlusion;
out vec3 world;
out vec3 normal;
out float ao;
flat out int mat;
#ifdef TOOLS
uniform mat4 model;
#endif
void main(){
 world=point/12000.;
 normal=packedSurface.xyz/127.;
 mat=int(packedSurface.w);
 ao=occlusion/255.;
 #ifdef TOOLS
 world=(model*vec4(point,1.)).xyz;
 normal=mat3(model)*packedSurface.xyz;
 ao=1.;
 #endif
 vec3 p=world;
 if(mirror>.5)p.y=-p.y;
 gl_Position=project(p);
}
`,oe=`uniform mat3 axes;
uniform vec3 eye;
uniform vec4 lens; // focal length in screen heights, aspect, center (bottom up)
uniform vec4 job; // dust, lather, gloss, interior
uniform vec4 tool; // world xyz, active tool
uniform vec4 processFX; // rinse, cabin progress, polishing, lamp level
uniform float clock;
uniform float mirror;
uniform sampler2D grain;
uniform sampler2D reflection;
const vec3 ice = vec3(.4,.68,1.);
const vec3 lamp = vec3(.88,.945,1.);
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float gate(float x,float a,float b,float f){return smoothstep(a-f,a+f,x)*(1.-smoothstep(b-f,b+f,x));}
vec4 project(vec3 p){
 vec3 q=(p-eye)*axes;
 return vec4((lens.zw*2.-1.)*q.z + q.xy*2.*lens.x/vec2(lens.y,1.),q.z*1.0004-.036,q.z);
}
vec2 screen(vec3 p){vec4 h=project(p);return h.xy/h.w*.5+.5;}
vec4 tex(vec2 uv){return texture(grain,uv);}
`,ae=`in vec2 st;out vec4 frag;
void main(){
 vec3 glow=vec3(0.);
 vec3 E=normalize(eye);
 float a=smoothstep(.05,.6,-E.z)*processFX.w;
 for(int i=0;i<2;i++){
   float s=i==0?1.:-1.;
   vec3 l=vec3(s*.68,.605,-1.873);
   vec2 diff=(st-screen(l))*vec2(lens.y,1.);
   float cut=smoothstep(-.48,.19,E.x*s-E.z*.60);
   float dist=length(diff);
   vec3 flare=vec3(.51,.74,1.)*(.45*exp(-dist*36.)+.14*exp(-dist*10.)+.39*exp(-abs(diff.x)*8.-abs(diff.y)*570.));
   glow+=a*cut*(flare+vec3(.8,.91,1.)*exp(-sq(dist*100.)));
 }
 frag=vec4(glow,0.);
}
`,re=`out vec2 st;
void main(){
 st=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(st*2.-1.,.99999,1.);
}
`,ce=`in vec4 tint;
out vec4 frag;
void main(){
 vec2 uv=gl_PointCoord*2.-1.;
 frag=vec4(tint.rgb,tint.a*sq(1.-min(1.,dot(uv,uv))));
}
`,ie=`out vec4 tint;
uniform vec2 viewport;
float rand(float seed){
 vec3 k=fract(vec3(seed)*vec3(.1031,.103,.0973));
 k+=dot(k,k.yzx+33.33);
 return fract((k.x+k.y)*k.z);
}
void main(){
 float i=float(gl_VertexID);
 bool rinse=processFX.x>.0001;
 float t=rinse?processFX.x:job.y;
 float z=rinse?mix(-2.7,2.7,t)-.09:mix(-2.82,3.28,t);
 float x=rand(i+1214.);
 float h=rand(i+7060.);
 float g=rand(i*2.7);
 float a=fract(rand(i+69.)+clock*(2.35+g));
 float w=.17+.74*smoothstep(.23,.8,t);
 vec3 hit=vec3(-.98+.94*x,.60+.61*gate(z,-.65,.83,.67)-.42*sq(1.-x),z+.44*(h-.5));
 bool splash=i>=4600.;
 vec3 p=mix(hit,vec3(-1.86,2.95,z+1.01),a)+vec3(.025-h*.05,.02-g*.04,.028-x*.056);
 float size=(rinse?3.7:5.4)*(.31+.83*g);
 float opacity=(rinse?.51:.62)*(1.-a*.63);
 if(splash){
   p=hit+vec3(-h*.42,a*(1.27*g-1.1*a),a*(g-.5)*1.7);
   size=(1.6+g*3.5)*(1.-a*.54);
   opacity=.56*(1.-a);
   if(i>=8600.){size=(16.+g*59.)*(1.+a*.42);opacity=.048*(1.-a);}
 }
 tint=vec4(rinse?vec3(.68,.85,1.):vec3(.92,.96,1.),opacity*gate(t,.037,.91,.034));
 gl_Position=project(p);
 gl_PointSize=max(1.,size*viewport.y/760.);
}
`,se=`in vec2 st;
out vec4 frag;
uniform vec2 viewport;
void main(){
 vec2 q=(st-lens.zw)*vec2(lens.y,1.)/lens.x;
 vec3 ray=normalize(axes*vec3(q,1.));
 vec2 delta=(st-lens.zw)*vec2(lens.y,1.);
 vec2 relative=delta*vec2(.9,1.);
 float g=exp(-dot(relative,relative)*2.5);
 vec4 texA=tex(vec2(st.x*.57-clock*.002,st.y*.65));
 vec4 texB=tex(vec2(st.x*1.24+clock*.003,st.y*.99));
 float fog=.49+.47*texA.a+.34*texB.b+.26*texA.b;
 vec3 sky=vec3(.025,.033,.047)+g*fog*vec3(.055,.071,.103)+vec3(.16,.224,.338)*exp(-sq((relative.x-.21)*2.)-sq((relative.y-.09)*7.))*fog;
 float beam=delta.x-delta.y*.72;
 sky+=vec3(.091,.112,.15)*gate(beam,-.52,-.48,.033)*g;
 sky+=vec3(.067,.122,.24)*gate(beam,.23,.45,.24)*g;
 float l=delta.y-.105-delta.x*.034;
 float halo=exp(-abs(l)*17.)*.4+exp(-abs(l)*90.)*.24;
 sky+=vec3(.024,.18,.68)*halo*g;
 float bars=gate(beam,.346,.364,.006)+gate(beam,.401,.414,.006)+gate(beam,.453,.461,.006);
 sky+=ice*bars*gate(delta.y,.09,.48,.01)*.21;
 sky+=vec3(.62,.84,1.)*gate(beam,.35,.36,.03)*g*.23;
 sky+=vec3(.05,.07,.12)*fog*gate(beam,-.3,.24,.23)*g;
 sky+=vec3(.1,.26,.73)*(1.-smoothstep(.0002,.003,abs(l)))*gate(abs(delta.x),.22,.82,.04);

 vec3 color=sky;
 if(ray.y<-.0001){
   float t=eye.y/(-ray.y);
   vec3 p=eye+ray*t;
   vec2 uv=p.xz;
   vec4 a=tex(uv*.343);
   vec4 b=tex(uv*1.42);
   float wet=sat(smoothstep(.22,.74,a.w+.19*b.g)*.87);
   float noise=a.r*.42+a.g*.23+a.b*.12+b.r*.36;
   float region=smoothstep(2.1,10.,length(uv));
   float pool=exp(-sq(length(uv-vec2(1.0,1.1))*.28));
   float contact=max(abs(uv.x)-.84,abs(uv.y)-1.87);
   float ao=.99*(1.-smoothstep(-.28,.66,contact));
   float wheels=length(vec2(abs(uv.x)-.85,abs(uv.y-.17)-1.33)*vec2(1.4,1.));
   ao=max(ao,1.-smoothstep(.1,.54,wheels));
   float back=dot(p.xz,axes[2].xz);
   float mist=exp(-sq((back-3.0)*.27))*g;
   float sid=dot(p.xz,axes[0].xz);
   float streak=exp(-sq((sid+1.45)*2.0))+.5*exp(-sq((sid-1.8)*2.7));
   vec3 floorCol=vec3(.04,.051,.065)+pool*vec3(.08,.112,.164)+(.75+streak)*mist*vec3(.22,.285,.36);
   floorCol+=(.036*noise+(.042+.15*wet)*pow(noise*1.4,3.))*vec3(.49,.72,1.)*(.12+.88*g);
   floorCol*=.62+noise*.83;
   vec2 off=(vec2(a.g*.67+a.r*.33,b.r*.22+a.g*.26+a.b*.52)-.5)*vec2(.024,.165);
   vec2 mp=st+off*(1.1-wet*.66);
   vec4 reflected=texture(reflection,mp)*.47+texture(reflection,mp+vec2(.004,.017))*.24+texture(reflection,mp+vec2(-.002,-.006))*.29;
   floorCol*=1.-ao*.96;
   floorCol*=1.-reflected.a*.6;
   floorCol+=reflected.rgb*(.095+.38*wet)*(.68+noise*.51)*(1.-ao*.86);
   floorCol+=streak*beam*beam*vec3(.26,.35,.54)*(.35+noise)*smoothstep(1.,3.,-back);
   color=mix(floorCol,sky,region);
 }
 float v=1.-.55*smoothstep(.48,1.17,length(delta));
 color*=v;
 color+=.015*(tex(gl_FragCoord.xy/512.).r-.5);
 frag=vec4(color,1.);
}
`,le=Object.assign({"./car.frag":ne,"./car.vert":te,"./common.glsl":oe,"./light.frag":ae,"./screen.vert":re,"./spray.frag":ce,"./spray.vert":ie,"./studio.frag":se}),C=Object.fromEntries(Object.entries(le).map(([p,e])=>[p.slice(2),e]));async function fe(p){const e=p.getContext("webgl2",{antialias:!0,alpha:!1,preserveDrawingBuffer:!1,powerPreference:"low-power"});if(!e||!window.DecompressionStream)throw Error("Using the rendered tour");const E=e.getExtension("WEBGL_debug_renderer_info"),h=E&&/swiftshader|llvmpipe|software/i.test(e.getParameter(E.UNMASKED_RENDERER_WEBGL));if(h)return null;const I=async t=>{const r=await fetch("/media/"+t+".dat");if(!r.ok)throw Error("Geometry unavailable");const i=await r.arrayBuffer();return new Uint8Array(i)[0]!==31?i:new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},[u,j,X,M]=await Promise.all(["italia","grain","nozzle","rotary"].map(I)),[_,O,b]=new Uint32Array(u,0,4),R=e.createVertexArray();function g(t,r="screen",i=""){const a=e.createProgram();for(const[o,l]of[[e.VERTEX_SHADER,r+".vert"],[e.FRAGMENT_SHADER,t+".frag"]]){const f=e.createShader(o);e.shaderSource(f,`#version 300 es
precision highp float;
precision highp int;
`+i+C["common.glsl"]+`
`+C[l]),e.compileShader(f),e.attachShader(a,f)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a)+e.getAttachedShaders(a).map(o=>e.getShaderInfoLog(o)).join(`
`));const s={};for(let o=0;o<e.getProgramParameter(a,e.ACTIVE_UNIFORMS);o++){const l=e.getActiveUniform(a,o).name;s[l]=e.getUniformLocation(a,l)}return{p:a,u:s}}const q=g("studio"),G=g("light"),H=g("car","car"),V=g("car","car",`#define TOOLS
`),W=g("spray","spray");function T(t,r,i=null){const a=e.createVertexArray();return e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),r.forEach(([s,o,l,f],d)=>{e.enableVertexAttribArray(d),e.vertexAttribPointer(d,s,o,!1,l,f)}),i&&(e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,i,e.STATIC_DRAW)),{obj:a,n:t.byteLength/r[0][2]}}const Y=T(new Uint8Array(u,16,_*12),[[3,e.SHORT,12,0],[4,e.BYTE,12,6],[1,e.UNSIGNED_SHORT,12,10]],new Uint32Array(u,16+_*12)),K=[X,M].map(t=>T(new Float32Array(t),[[3,e.FLOAT,28,0],[4,e.FLOAT,28,12]]));e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,512,512,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(j)),e.generateMipmap(e.TEXTURE_2D),e.activeTexture(e.TEXTURE1);const z=e.createFramebuffer(),w=e.createTexture(),A=e.createRenderbuffer();e.bindTexture(e.TEXTURE_2D,w);for(const t of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,t,e.LINEAR);for(const t of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,t,e.CLAMP_TO_EDGE);const F=t=>t.map(r=>r/Math.hypot(...t)),k=([t,r,i],[a,s,o])=>[r*o-i*s,i*a-t*o,t*s-r*a];let U=0,D=0;function Z(t){const{eye:r,target:i,job:a,fx:s,tool:o,lens:l,cx:f,cy:d,clock:J}=t,v=p.width,m=p.height,y=F(i.map((c,n)=>c-r[n])),S=F(k(y,[0,1,0])),Q=k(S,y),$=[...S,...Q,...y];(U!==v||D!==m)&&(U=v,D=m,e.bindFramebuffer(e.FRAMEBUFFER,z),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,v>>1,m>>1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindRenderbuffer(e.RENDERBUFFER,A),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,v>>1,m>>1),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,w,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,A));function x({p:c,u:n},ee=0){if(e.useProgram(c),n.axes&&e.uniformMatrix3fv(n.axes,!1,$),n.eye&&e.uniform3fv(n.eye,r),n.lens&&e.uniform4f(n.lens,l,v/m,f,d),n.job&&e.uniform4fv(n.job,a),n.processFX&&e.uniform4fv(n.processFX,s),n.tool&&e.uniform4fv(n.tool,o),n.viewport&&e.uniform2f(n.viewport,v,m),n.clock&&e.uniform1f(n.clock,J),n.mirror&&e.uniform1f(n.mirror,ee),n.reflection&&e.uniform1i(n.reflection,1),n.grain&&e.uniform1i(n.grain,0),n.model){const B=o[3]===2?-.22:.23,L=Math.sin(B),P=Math.cos(B);e.uniformMatrix4fv(n.model,!1,[1,0,0,0,0,P,L,0,0,-L,P,0,o[0],o[1],o[2],1])}}function N(c){x(c),e.bindVertexArray(R),e.drawArrays(e.TRIANGLES,0,3)}for(const c of[1,0]){if(e.bindFramebuffer(e.FRAMEBUFFER,c?z:null),e.viewport(0,0,v>>c,m>>c),e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),c||N(q),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE),e.frontFace(c?e.CW:e.CCW),x(H,c),e.bindVertexArray(Y.obj),e.drawElements(e.TRIANGLES,b,e.UNSIGNED_INT,0),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.drawElements(e.TRIANGLES,O-b,e.UNSIGNED_INT,b*4),e.disable(e.CULL_FACE),o[3]){e.disable(e.BLEND),x(V,c);const n=K[o[3]-1];e.bindVertexArray(n.obj),e.drawArrays(e.TRIANGLES,0,n.n),e.enable(e.BLEND)}c||((s[0]>.001&&s[0]<.97||a[1]>.001&&a[1]<.97)&&(e.depthMask(!1),x(W),e.bindVertexArray(R),e.drawArrays(e.POINTS,0,9300),e.depthMask(!0)),e.disable(e.DEPTH_TEST),e.blendFunc(e.ONE,e.ONE),N(G))}}return{draw:Z,soft:h}}export{fe as studio};
