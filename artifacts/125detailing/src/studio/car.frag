in vec3 world;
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
