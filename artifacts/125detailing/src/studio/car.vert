layout(location=0) in vec3 point;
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
