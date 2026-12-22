uniform mat3 axes;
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
