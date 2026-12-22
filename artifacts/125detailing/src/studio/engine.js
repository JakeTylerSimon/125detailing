// Compile the original shader sources into the lazy-loaded WebGL module.
const files = import.meta.glob('./*.{frag,vert,glsl}', { query: '?raw', import: 'default', eager: true });
const shaders = Object.fromEntries(Object.entries(files).map(([path,source])=>[path.slice(2), source]));

export async function studio(canvas) {
  const gl=canvas.getContext("webgl2",{antialias:true,alpha:false,preserveDrawingBuffer:false,powerPreference:"low-power"});
  if(!gl || !window.DecompressionStream) throw Error("Using the rendered tour");
  const debug=gl.getExtension('WEBGL_debug_renderer_info');
  const soft=debug&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
  if(soft)return null;
  const fetchModel=async name=>{
    const response=await fetch('/media/'+name+'.dat');
    if(!response.ok) throw Error("Geometry unavailable");
    const bytes=await response.arrayBuffer();
    if(new Uint8Array(bytes)[0]!==31)return bytes;
    return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  };
  const [auto,grain,nozzle,rotary]=await Promise.all(['italia','grain','nozzle','rotary'].map(fetchModel));
  const [n,count,opaque]=new Uint32Array(auto,0,4);
  const triangle=gl.createVertexArray();
  function link(f,v="screen",flags=""){
    const p=gl.createProgram();
    for(const [type,name] of [[gl.VERTEX_SHADER,v+'.vert'],[gl.FRAGMENT_SHADER,f+'.frag']]){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,"#version 300 es\nprecision highp float;\nprecision highp int;\n"+flags+shaders['common.glsl']+"\n"+shaders[name]);
      gl.compileShader(shader);gl.attachShader(p,shader);
    }
    gl.linkProgram(p);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS)){
      throw Error(gl.getProgramInfoLog(p)+gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join("\n"));
    }
    const u={};
    for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){
      const name=gl.getActiveUniform(p,i).name;
      u[name]=gl.getUniformLocation(p,name);
    }
    return {p,u};
  }
  const bg=link("studio"),light=link("light"),car=link("car","car"),tools=link("car","car","#define TOOLS\n"),water=link("spray","spray");
  function upload(data,attributes,index=null){
    const obj=gl.createVertexArray();gl.bindVertexArray(obj);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
    attributes.forEach(([size,type,stride,offset],i)=>{
      gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,size,type,false,stride,offset);
    });
    if(index){
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,index,gl.STATIC_DRAW);
    }
    return {obj,n:data.byteLength/attributes[0][2]};
  }
  const body=upload(new Uint8Array(auto,16,n*12),[[3,gl.SHORT,12,0],[4,gl.BYTE,12,6],[1,gl.UNSIGNED_SHORT,12,10]],new Uint32Array(auto,16+n*12));
  const equipment=[nozzle,rotary].map(a=>upload(new Float32Array(a),[[3,gl.FLOAT,28,0],[4,gl.FLOAT,28,12]]));
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,512,512,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(grain));
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.activeTexture(gl.TEXTURE1);
  const mirror=gl.createFramebuffer(), floor=gl.createTexture(),depth=gl.createRenderbuffer();
  gl.bindTexture(gl.TEXTURE_2D,floor);
  for(const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR);
  for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
  const normalize=v=>v.map(x=>x/Math.hypot(...v));
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  let width=0,height=0;
  function draw(spec){
    const {eye,target,job,fx,tool,lens,cx,cy,clock}=spec;
    const w=canvas.width,h=canvas.height;
    const z=normalize(target.map((x,i)=>x-eye[i])),x=normalize(cross(z,[0,1,0])),y=cross(x,z);
    const frame=[...x,...y,...z];
    if(width!==w||height!==h){
      width=w;height=h;
      gl.bindFramebuffer(gl.FRAMEBUFFER,mirror);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w>>1,h>>1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.bindRenderbuffer(gl.RENDERBUFFER,depth);
      gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w>>1,h>>1);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,floor,0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
    }
    function activate({p,u},flip=0){
      gl.useProgram(p);
      if(u.axes)gl.uniformMatrix3fv(u.axes,false,frame);
      if(u.eye)gl.uniform3fv(u.eye,eye);
      if(u.lens)gl.uniform4f(u.lens,lens,w/h,cx,cy);
      if(u.job)gl.uniform4fv(u.job,job);
      if(u.processFX)gl.uniform4fv(u.processFX,fx);
      if(u.tool)gl.uniform4fv(u.tool,tool);
      if(u.viewport)gl.uniform2f(u.viewport,w,h);
      if(u.clock)gl.uniform1f(u.clock,clock);
      if(u.mirror)gl.uniform1f(u.mirror,flip);
      if(u.reflection)gl.uniform1i(u.reflection,1);
      if(u.grain)gl.uniform1i(u.grain,0);
      if(u.model){
        const a=tool[3]===2?-.22:.23,s=Math.sin(a),c=Math.cos(a);
        gl.uniformMatrix4fv(u.model,false,[1,0,0,0,0,c,s,0,0,-s,c,0,tool[0],tool[1],tool[2],1]);
      }
    }
    function full(program){
      activate(program);gl.bindVertexArray(triangle);gl.drawArrays(gl.TRIANGLES,0,3);
    }
    for(const flip of [1,0]){
      gl.bindFramebuffer(gl.FRAMEBUFFER,flip?mirror:null);
      gl.viewport(0,0,w>>flip,h>>flip);
      gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.disable(gl.DEPTH_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      if(!flip)full(bg);
      gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);
      gl.frontFace(flip?gl.CW:gl.CCW);
      activate(car,flip);
      gl.bindVertexArray(body.obj);
      gl.drawElements(gl.TRIANGLES,opaque,gl.UNSIGNED_INT,0);
      gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      gl.drawElements(gl.TRIANGLES,count-opaque,gl.UNSIGNED_INT,opaque*4);
      gl.disable(gl.CULL_FACE);
      if(tool[3]){
        gl.disable(gl.BLEND);
        activate(tools,flip);
        const detail=equipment[tool[3]-1];
        gl.bindVertexArray(detail.obj);gl.drawArrays(gl.TRIANGLES,0,detail.n);
        gl.enable(gl.BLEND);
      }
      if(!flip){
        if((fx[0]>.001&&fx[0]<.97)||(job[1]>.001&&job[1]<.97)){
          gl.depthMask(false);activate(water);gl.bindVertexArray(triangle);
          gl.drawArrays(gl.POINTS,0,9300);gl.depthMask(true);
        }
        gl.disable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE);full(light);
      }
    }
  }
  return {draw,soft};
}
