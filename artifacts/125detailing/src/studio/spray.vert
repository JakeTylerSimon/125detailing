out vec4 tint;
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
