in vec4 tint;
out vec4 frag;
void main(){
 vec2 uv=gl_PointCoord*2.-1.;
 frag=vec4(tint.rgb,tint.a*sq(1.-min(1.,dot(uv,uv))));
}
