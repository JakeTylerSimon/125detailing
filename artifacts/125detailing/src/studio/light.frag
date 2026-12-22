in vec2 st;out vec4 frag;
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
