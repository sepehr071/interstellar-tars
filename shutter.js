import * as T from 'three'

const vertexShader=`
  varying vec2 uv0;
  void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }
`

// A quarter-size radiance pyramid keeps the halo proportional to the light source.
const highlights=`
  varying vec2 uv0;
  uniform sampler2D frame;
  uniform vec2 size;
  void main(){
    vec2 px=1./size;
    vec3 c=.25*(texture2D(frame,uv0+px).rgb+texture2D(frame,uv0-px).rgb+
      texture2D(frame,uv0+vec2(px.x,-px.y)).rgb+texture2D(frame,uv0+vec2(-px.x,px.y)).rgb);
    float bright=max(c.r,max(c.g,c.b));
    gl_FragColor=vec4(min(c,vec3(15.))*smoothstep(.46,2.05,bright),1.);
  }`

const develop=`
  varying vec2 uv0;
  uniform sampler2D frame,depth,glare;
  uniform vec2 size;
  uniform mat4 worldFromClip,clipFromWorld;
  uniform vec3 rotation;
  uniform float focus,iris,time,glass,exposure;
  float noise(vec2 p){return fract(52.982*fract(dot(vec2(.06711056,.00583715),p)));}
  vec4 positionAt(vec2 uv,float z){
    vec4 p=worldFromClip*vec4(uv*2.-1.,z*2.-1.,1.);
    return vec4(p.xyz,1.)/p.w;
  }
  float occlusion(vec4 p,vec3 n,float angle){
    vec2 dir=vec2(cos(angle),sin(angle));
    float pixel=p.w/size.y,occ=0.;
    float radius=clamp(size.y*.036,12.,58.);
    for(int i=1;i<=10;i++){
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
      float f=float(i)*.1;
      vec2 uv=uv0+dir*(1.55+radius*f*f)/size;
      vec3 delta=positionAt(uv,textureLod(depth,uv,0.).r).xyz-p.xyz;
      float r=max(length(delta),pixel);
      float cosine=(dot(delta,n)-pixel*.42)/r;
      occ+=max(cosine-.125,0.)*(1.-smoothstep(.1,1.,r/(pixel*radius*1.95)));
    }
    return clamp(1.-occ*.136,.44,1.);
  }
  // Project tangential velocity at the visible surface. Sky, hull and wheel move independently.
  vec2 streak(vec4 p,bool space){
    if(space){
      vec2 fromAxis=(uv0-.5)*size;
      return vec2(-fromAxis.y,fromAxis.x)*rotation.z/size;
    }
    float spin=p.z>4.88?rotation.y:rotation.x;
    vec4 shift=clipFromWorld*vec4(-p.y,p.x,0.,0.);
    return spin*.5*(shift.xy-(uv0*2.-1.)*shift.w)/p.w;
  }
  vec3 sampleFilm(vec2 velocity,float defocus,float angle){
    float path=length(velocity*size);
    vec3 c=texture2D(frame,uv0).rgb;
    if(path<.75&&defocus<.67)return c;
    velocity*=min(1.,27./max(path,.01));
    vec2 disk=vec2(cos(angle),sin(angle))*defocus/size;
    for(int i=1;i<=12;i++){
      float f=(float(i)-.5)/12.;
      disk=mat2(-.73737,.67549,-.67549,-.73737)*disk;
      c+=textureLod(frame,uv0+(f-.5)*velocity+disk*sqrt(f),0.).rgb;
    }
    return c/13.;
  }
  vec3 printCurve(vec3 c){
    c=max(c*exposure,vec3(0.));
    float y=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c,vec3(y),.086+.22*smoothstep(1.6,6.,y));
    c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
    return mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
  }
  void main(){
    float z=texture2D(depth,uv0).r;
    bool space=z>=.999999;
    vec4 p=positionAt(uv0,z);
    vec3 a=cross(dFdx(p.xyz),dFdy(p.xyz));
    vec3 n=a*inversesqrt(max(1.e-19,dot(a,a)));
    float angle=6.283*noise(gl_FragCoord.xy);
    float ao=space?1.:occlusion(p,n,angle);
    float coc=iris*min(1.35,abs(1.-focus/p.w))*size.y;
    vec3 radiance=sampleFilm(streak(p,space),coc,angle)*ao;
    vec3 haze=textureLod(glare,uv0,1.25).rgb*.25+textureLod(glare,uv0,2.85).rgb*.36+
      textureLod(glare,uv0,4.2).rgb*.24+textureLod(glare,uv0,5.75).rgb*.15;
    vec2 lens=uv0*2.-1.;
    radiance+=haze*(.112+.086*glass);
    radiance*=1.-.132*dot(lens,lens);
    vec3 c=printCurve(radiance);
    float grain=noise(gl_FragCoord.xy+floor(time*24.)*vec2(.81,.37))-.5;
    c=vec3(.008,.011,.016)+c*vec3(.986,.982,.978)+grain*.014;
    gl_FragColor=vec4(c,1.);
  }`

export function shutter(renderer,touch){
  const gl=renderer.getContext()
  const hdr=renderer.extensions.has('EXT_color_buffer_float')
  const type=hdr?T.HalfFloatType:T.UnsignedByteType
  const samples=gl.getInternalformatParameter(gl.RENDERBUFFER,hdr?gl.RGBA16F:gl.RGBA8,gl.SAMPLES)
  const target=new T.WebGLRenderTarget(1,1,{type,depthTexture:new T.DepthTexture(1,1),
    samples:touch?0:samples.find(n=>n<=(devicePixelRatio>1.3?2:4))||0})
  const bloom=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false,
    minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true})
  const size=new T.Vector2(),eye=new T.Camera()
  const u={size:{value:size},frame:{value:target.texture},depth:{value:target.depthTexture},
    glare:{value:bloom.texture},time:{value:0},glass:{value:0},exposure:{value:1},
    worldFromClip:{value:new T.Matrix4()},clipFromWorld:{value:new T.Matrix4()},
    rotation:{value:new T.Vector3()},focus:{value:0},iris:{value:0}}
  const pass=fragmentShader=>new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:u,
    depthTest:false,depthWrite:false,toneMapped:false})
  const gather=pass(highlights),finish=pass(develop)
  const film=new T.Mesh(new T.PlaneGeometry(2,2),gather)
  film.frustumCulled=false
  return {
    begin(){
      renderer.getDrawingBufferSize(size)
      target.setSize(size.x,size.y)
      bloom.setSize(Math.ceil(size.x/4),Math.ceil(size.y/4))
      renderer.setRenderTarget(target)
    },
    expose(camera,s,shot,steady){
      const cabin=shot==='cabin',menu=shot==='menu'
      const tracking=cabin||shot==='couple'||shot==='pin'||shot==='chase'||shot==='wing'
      const bank=tracking?s.rpm:0
      u.rotation.value.set(s.target-bank,s.rpm-bank,-bank).multiplyScalar(steady||menu?0:-Math.PI/(30*111))
      u.worldFromClip.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse)
      u.clipFromWorld.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
      u.glass.value=+cabin
      u.time.value=steady?0:s.time
      u.focus.value=camera.focus
      u.iris.value=shot==='pin'||shot==='release'||shot==='override'?.0065:shot==='seal'||shot==='engines'?.0023:0
      u.exposure.value=menu?.94:cabin?.84:.88
      renderer.setRenderTarget(bloom)
      film.material=gather
      renderer.render(film,eye)
      renderer.setRenderTarget(null)
      film.material=finish
      renderer.render(film,eye)
    }
  }
}
