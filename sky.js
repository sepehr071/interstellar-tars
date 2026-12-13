import * as T from 'three'
import clouds from './clouds.webp'
import catalogue from './starmap_4k.jpg'

// Integrate u = M/r along each ray once. The two disc crossings are π apart.
// Each pair of bytes stores 4u, preserving precision with hardware filtering.
function discRays(){
 const width=1536, steps=256, h=Math.PI/steps
 const data=new Uint8Array(width*(steps+1)*4)
 for(let i=0;i<width;i++){
   const impact=3*Math.sqrt(3)*12*((i+.5)/width)**2
   let u=0, prev=-Math.sin(h)/impact
   for(let j=0;j<=2*steps;j++){
     const n=Math.round(65535*Math.min(1,4*u))
     const offset=(i+width*(j<=steps?j:j-steps))*4
     if(j<=steps){data[offset]=n>>8; data[offset+1]=n&255}
     const second=j===steps?i*4:offset
     if(j>=steps){data[second+2]=n>>8; data[second+3]=n&255}
     if(u>.4)continue
     const next=2*u-prev+h*h*u*(3*u-1)
     if(next<=0)break
     prev=u
     u=next
   }
 }
 const rays=new T.DataTexture(data,width,steps+1)
 rays.minFilter=rays.magFilter=T.LinearFilter
 rays.needsUpdate=true
 return rays
}

function dustTexture(){
 let seed=723
 const data=new Uint8Array(256*256)
 for(let i=0;i<data.length;i++){
   seed=seed*16807%2147483647
   data[i]=seed&255
 }
 const dust=new T.DataTexture(data,256,256,T.RedFormat)
 dust.wrapS=dust.wrapT=T.RepeatWrapping
 dust.magFilter=T.LinearFilter
 dust.minFilter=T.LinearMipmapLinearFilter
 dust.generateMipmaps=true
 dust.needsUpdate=true
 return dust
}

export function sky(scene,sun,software){
 // Reflections of the bright limb against dark space on glass and metal.
 const horizon=document.createElement('canvas')
 horizon.width=512
 horizon.height=256
 const ctx=horizon.getContext('2d')
 const light=ctx.createLinearGradient(0,0,0,256)
 for(const [height,color] of [[0,'#060a12'],[.51,'#101925'],[.56,'#acdcff'],[.57,'#ffffff'],[.59,'#5da2ef'],[1,'#213d65']]){
   light.addColorStop(height,color)
 }
 ctx.fillStyle=light
 ctx.fillRect(0,0,512,256)
 const glint=ctx.createRadialGradient(320,138,0,320,138,60)
 glint.addColorStop(0,'#fff0cc')
 glint.addColorStop(.24,'#ffb16c77')
 glint.addColorStop(1,'#fc8c5000')
 ctx.fillStyle=glint
 ctx.fillRect(0,0,512,256)
 scene.environment=new T.CanvasTexture(horizon)
 scene.environment.colorSpace=T.SRGBColorSpace
 scene.environment.mapping=T.EquirectangularReflectionMapping
 scene.environmentIntensity=.75
 const loader=new T.TextureLoader()
 const weather=loader.load(clouds),starMap=loader.load(catalogue)
 weather.wrapS=weather.wrapT=starMap.wrapS=T.RepeatWrapping
 weather.anisotropy=software?1:4
 const mat=new T.ShaderMaterial({
   defines:software?{SOFTWARE:1}:{},
   depthWrite:false,
   uniforms:{
     clouds:{value:weather},mapStars:{value:starMap},aspect:{value:1},sun:{value:sun},
     time:{value:0},descent:{value:0},abyss:{value:0},zoom:{value:1},offset:{value:new T.Vector2()},
     rays:{value:discRays()},dust:{value:dustTexture()},look:{value:new T.Vector2()}
   },
   vertexShader:`varying vec2 v;
   varying vec3 worldRay;
   void main(){
     v=uv;
     vec2 ray=(position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
     worldRay=vec3(ray,-1.)*mat3(viewMatrix);
     gl_Position=vec4(position.xy,1.,1.);
   }`,
   fragmentShader:`varying vec2 v;
   varying vec3 worldRay;
   uniform sampler2D clouds,rays,dust,mapStars;
   uniform vec3 sun;
   uniform float aspect,time,descent,abyss,zoom;
   uniform vec2 offset,look;
   float grain(vec2 p){return texture2D(dust,p).r;}
   vec3 stars(vec3 d){
     vec2 skyUV=vec2(atan(d.x,-d.z)*.159155+.66,asin(clamp(d.y,-1.,1.))*.31831+.5);
     vec3 field=texture2D(mapStars,skyUV).rgb;
     float peak=max(field.r,max(field.g,field.b));
     vec3 dustGlow=mix(field,vec3(peak),.42);
     return vec3(.0003,.00059,.0012)+dustGlow*dustGlow*(.185+peak*peak*.76);
   }
   // Blend in a second weather front before the polar stretch of the source map.
   float cloudAt(vec2 uv){
     float polar=smoothstep(.285,.415,abs(fract(uv.y)-.5));
     return mix(texture2D(clouds,uv).r,texture2D(clouds,uv+vec2(.37,.5)).r,polar);
   }
   float strata(vec2 uv){
     #ifdef SOFTWARE
     return cloudAt(uv);
     #else
     vec2 fine=vec2(.24,-.58)+uv*5.81;
     return cloudAt(uv)*.52+cloudAt(fine)*.28+cloudAt(fine*5.13)*.14+cloudAt(fine*21.51)*.06;
     #endif
   }
   // The camera is one unit from the planet's center. Intersect the two cloud
   // shells separately so the low deck recedes faster than the high cirrus.
   vec3 orbit(vec3 d){
     vec3 axis=normalize(vec3(.227,-.97,-.091));
     float horizon=mix(.26,.129,descent);
     float view=dot(axis,d);
     float height=horizon-view;
     float daylight=dot(d,sun);
     float solar=length(d-sun);
     float limbLight=smoothstep(-.55,.59,daylight);
     float incidence=sqrt(max(0.,view*view-horizon*horizon));
     vec3 color=stars(d);
     float edge=max(.0005,fwidth(height));
     if(height<edge){
       vec3 n=normalize(d*(view-incidence)-axis);
       vec3 hi=d*(view-sqrt(incidence*incidence+.0022))-axis;
       float mu=dot(n,sun);
       float key=smoothstep(-.065,.42,mu);
       vec2 flow=vec2(.00049,-.00015)*time;
       vec2 coord=vec2(.326,.41)+n.xz*vec2(.69,1.3)+flow;
       vec2 upper=vec2(.18,.22)+hi.xz*vec2(1.11,2.1)+flow*.86;
       vec2 lightUV=(sun-mu*n).xz*vec2(.69,1.3);
       float layer=strata(coord);
       float cirrus=strata(upper);
       float ridge=layer-strata(coord+lightUV*.000181);
       float shadow=layer-cloudAt(coord+lightUV*.00137);
       float shade=cloudAt(coord+lightUV*.0057);
       float relief=clamp(.58+ridge*3.1+shadow*.49-.2*shade,.06,1.52);
       float cover=smoothstep(.07,.87,layer);
       float sunTint=smoothstep(.01,.37,mu);
       vec3 tint=mix(vec3(1.,.6,.32),vec3(.96,.979,1.),sunTint);
       vec3 ice=vec3(.027,.064,.107)*(.12+key*(.56+.9*layer));
       vec3 cloud=vec3(.028,.057,.091)+tint*relief*key;
       float cloudLight=clamp(.58+2.*(cirrus-strata(upper+lightUV*.00024)),.12,1.45);
       vec3 surface=mix(ice,cloud,cover);
       surface=mix(surface,vec3(.048,.078,.115)+tint*key*cloudLight,.62*cirrus*cirrus);
       float fog=1.-exp(-.024/(incidence+.004));
       float dusk=descent*(.25+limbLight*.75);
       vec3 air=mix(vec3(.077,.235,.54),vec3(.87,.36,.15),dusk)*(.25+key);
       surface=mix(surface,air,fog)*(.28+.72*smoothstep(-.07,.15,mu));
       color=mix(color,surface,1.-smoothstep(-edge,edge,height));
     }
     // The low warm band thins into a higher blue layer at grazing angles.
     float h=abs(height);
     vec3 skyBlue=vec3(.052,.227,.58);
     vec3 horizonLight=mix(vec3(.38,.7,1.),vec3(1.,.39,.12),descent);
     float radiance=.26+1.25*limbLight*limbLight;
     color+=skyBlue*exp(-h*69.)*radiance*(1.-.6*descent);
     color+=horizonLight*exp(-h*224.)*radiance;
     color+=vec3(.89,.88,1.)*exp(-h*760.)*radiance;
     color+=descent*vec3(.46,.129,.026)*exp(-h*26.)*radiance;
     if(height>0.)color+=vec3(1.,.86,.68)*(9.*exp(-solar*136.)+.0038/(solar*solar+.0003));
     return color;
   }
   // Differential rotation in polar coordinates keeps the dust anchored to the disc.
   float emission(float u,float angle,float impact){
     float radius=1./max(u,.0001);
     float band=log(radius/6.);
     float speed=u*sqrt(u);
     float shift=sqrt(max(0.,1.-3.*u))/max(.35,1.-impact*speed);
     float light=smoothstep(.0,.108,band)*exp(-2.08*abs(band))*pow(shift,1.52);
     float elapsed=time-330.;
     float phase=angle+elapsed*speed*.218;
     vec2 orbit=vec2(cos(phase*6.283),sin(phase*6.283));
     vec2 gas=vec2(phase,band);
     float drift=grain(orbit*.021+band*vec2(.043,.085));
     gas.y+=.055*(drift-.5)+.013*(grain(orbit*.097+band*.18)-.5);
     float clouds=grain(orbit*.061+gas.y*vec2(.13,.21));
     float layers=.48*grain(gas*vec2(1.,.54))+.52*grain(gas*vec2(2.,1.43)+vec2(.002*elapsed,0.));
     float streak=grain(gas*vec2(2.,4.7));
     return light*(.21+2.9*layers*layers)*(.6+.84*streak)*(.55+.95*clouds);
   }
   vec3 singularity(vec2 p){
     const float pi=3.14159265;
     float scale=min(.145,aspect*.225)*zoom;
     vec2 q=mat2(.997,-.077,.077,.997)*(p-offset)/scale;
     float r=max(length(q),.00001);
     vec2 dir=q/r;
     float tilt=.053+.026*sin((time-330.)*.066);
     float psi=.5*pi+atan(dir.y,tilt);
     vec4 raysUV=texture2D(rays,vec2(sqrt(r/12.),(psi/pi*256.+.5)/257.));
     vec2 unpack=vec2(256.,1.)/1028.;
     float u1=dot(raysUV.rg,unpack);
     float u2=dot(raysUV.ba,unpack);
     float theta=atan(-dir.x*sin(psi),-cos(psi))/(2.*pi)+.5;
     float doppler=5.19*q.x;
     float light=emission(u1,theta,doppler)+.75*emission(u2,theta+.5,doppler);
     float edge=abs(r-1.);
     float gap=abs(q.y+tilt*(1.+q.x*q.x*.048));
     float flare=exp(-gap*13.)/(1.+.095*q.x*q.x);
     light+=.27*exp(-edge*min(91.,.8/max(.001,fwidth(r))))+.021*exp(-edge*11.)+.2*flare;
     float hot=smoothstep(-1.6,1.65,q.x);
     vec3 c=vec3(1.)-exp(-mix(vec3(4.93,2.38,.98),vec3(4.58,2.81,1.61),hot)*light);
     c+=vec3(.31,.185,.092)*exp(-edge*5.2)*smoothstep(.75,1.5,r)+vec3(.46,.29,.16)*flare;
     c+=vec3(.12,.078,.035)*exp(-gap*4.)/(.75+q.x*q.x*.079);
     vec2 bent=p-dir*scale*(2.15/max(r,1.)+.12/(edge+.06));
     vec3 background=stars(normalize(vec3(bent,-.68)))*smoothstep(1.25,1.5,r);
     return c*c*1.26+background*clamp(1.-c,0.,1.);
   }
   void main(){
     vec2 p=(v-.5)*vec2(aspect,1.)+look;
     vec3 col=vec3(0.);
     if(abyss<1.)col=orbit(normalize(worldRay));
     if(abyss>0.)col=mix(col,singularity(p),abyss);
     gl_FragColor=vec4(col,1.);
     #ifdef SOFTWARE
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     #endif
   }`
 })
 const bg=new T.Mesh(new T.PlaneGeometry(2,2),mat)
 bg.frustumCulled=false
 // Reject fragments covered by the opaque hull before shading the sky.
 bg.renderOrder=10
 scene.add(bg)
 return mat.uniforms
}
