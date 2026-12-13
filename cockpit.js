import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export function surface(width,height){
  const c=document.createElement('canvas')
  c.width=width
  c.height=height
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  return {map,ctx:c.getContext('2d')}
}

export function finish(){
  const {map,ctx}=surface(256,256)
  let seed=127
  function random(){return (seed=seed*16807%2147483647)/2147483647}
  const grain=ctx.createImageData(256,256)
  for(let i=0;i<grain.data.length;i+=4){
    const v=198+56*random()
    grain.data[i]=grain.data[i+1]=grain.data[i+2]=v
    grain.data[i+3]=255
  }
  ctx.putImageData(grain,0,0)
  for(let i=0;i<350;i++){
    ctx.fillStyle=i%3?'#ffffff9a':'#38383877'
    ctx.fillRect(random()*256,random()*256,random()**4*23+1,.7)
  }
  map.wrapS=map.wrapT=T.RepeatWrapping
  return map
}

// Both displays share a single texture and refresh independently of the 3D frame rate.
function instruments(){
  const {map,ctx:c}=surface(1024,320)
  map.generateMipmaps=false
  map.minFilter=T.LinearFilter
  const cyan='#aee5ed',amber='#ffbd73',white='#eff6e7',steel='#8eafbe',dim='#355463'
  function text(value,x,y,size,color=white,align='left'){
    c.fillStyle=color
    c.font='bold '+size+'px monospace'
    c.textAlign=align
    c.fillText(value,x,y)
  }
  function bar(x,y,w,h,color){
    c.fillStyle=color
    c.fillRect(x,y,w,h)
  }
  function meter(x,y,w,f,color){
    bar(x,y,w,12,'#233c42')
    bar(x,y,w*T.MathUtils.clamp(f,0,1),12,color)
    for(let i=1;i<16;i++)bar(x+i*w/16,y,2,12,'#071419')
  }
  function arc(radius,color,width=2,from=0,to=Math.PI*2){
    c.beginPath()
    c.arc(0,0,radius,from,to)
    c.lineWidth=width
    c.strokeStyle=color
    c.stroke()
  }
  function ticks(steps,start,span,outer,major){
    for(let i=0;i<=steps;i++){
      const n=i%major?6:15
      c.save()
      c.rotate(start+i*span/steps)
      bar(outer-n,-1,n,2,n===6?dim:steel)
      c.restore()
    }
  }
  function gyro(d,rotation){
    const from=Math.PI*.73,span=Math.PI*1.54
    c.save()
    c.translate(138,138)
    ticks(35,from,span,105,5)
    arc(83,dim,3,from,from+span)
    const spin=T.MathUtils.clamp(d.rpm/70,0,1)*span
    arc(83,cyan,4,from,from+spin)
    for(const [a,color] of [[from+d.target*span/70,amber],[from+spin,white]]){
      c.save()
      c.rotate(a)
      bar(76,-4,36,8,color)
      c.restore()
    }
    text(rotation,0,10,52,white,'center')
    text('RPM',0,42,22,steel,'center')
    text('ROLL',0,90,22,cyan,'center')
    c.restore()
    bar(257,16,2,224,dim)
    text('PILOT',278,39,22,steel)
    text(d.pilot,482,39,25,cyan,'right')
    bar(278,54,208,2,dim)
    text('TARGET',278,87,23,steel)
    text(d.target.toFixed(1),278,136,51,amber)
    text('YAW',278,175,23,steel)
    text((d.yaw>0?'+':'')+d.yaw.toFixed(1)+'°',278,221,43)
  }
  function radar(d,range){
    const state=d.locked?'LOCKED':d.label.toUpperCase()
    text(state,537,39,23,d.locked?'#b5efb9':cyan)
    bar(537,54,210,2,dim)
    text('RANGE',537,87,23,steel)
    text('FT',744,87,22,steel,'right')
    text(range,537,149,62)
    for(const [i,name,value,color] of [[0,'PWR',d.power,cyan],[1,'TEMP',d.heat,d.heat>75?'#ff785f':amber]]){
      const y=188+37*i
      text(name,537,y,22,steel)
      meter(612,y-13,130,value/100,color)
    }
    c.save()
    c.translate(886,128)
    ticks(48,0,2*Math.PI,105,4)
    arc(85,dim)
    arc(44,dim)
    bar(-84,-1,168,2,dim)
    bar(-1,-84,2,168,dim)
    const x=T.MathUtils.clamp(d.x,-9,9)*7,y=T.MathUtils.clamp(d.y,-9,9)*7
    c.translate(-x,y)
    c.rotate((d.offset||0)*Math.PI/180)
    for(let i=0;i<6;i++){
      const engaged=d.locked||d.grip*6>=i+1
      arc(63,engaged?'#bcffc9':steel,engaged?8:4,-.23,.23)
      c.rotate(Math.PI/3)
    }
    c.strokeStyle=d.locked?white:amber
    c.lineWidth=4
    c.strokeRect(-12,-12,24,24)
    bar(-3,-3,6,6,white)
    c.restore()
  }
  const glass=c.createLinearGradient(0,0,0,256)
  glass.addColorStop(0,'#8bb2c824')
  glass.addColorStop(.4,'#19334400')
  glass.addColorStop(1,'#00000022')
  let previous=-Infinity,lastShape,lastPilot
  function paint(d,portrait){
    if(lastShape===portrait&&d.pilot===lastPilot&&d.time>=previous&&d.time-previous<1/24)return
    lastShape=portrait
    lastPilot=d.pilot
    previous=d.time
    bar(0,0,1024,256,'#07141c')
    const rotation=d.rpm.toFixed(1),range=Math.max(0,d.feet).toFixed(d.feet<100?1:0)
    if(portrait){
      c.save()
      c.scale(1,.55)
      text('SPIN   RPM',30,109,66,steel)
      text(rotation,22,313,154,cyan)
      text('RANGE   FT',540,109,66,steel)
      text(range,536,313,154)
      c.restore()
      meter(30,214,445,d.rpm/70,cyan)
      meter(540,214,445,d.heat/100,d.heat>75?'#ff785f':amber)
    }else{
      gyro(d,rotation)
      radar(d,range)
    }
    bar(0,0,1024,256,glass)
    for(let y=0;y<256;y+=4)bar(0,y,1024,1,'#00000034')
    bar(0,256,1024,64,'#111517')
    const latched=['LATCH',d.grip>0,d.locked?'#baf3b0':amber]
    const alarm=['ALARM',d.alarm>.65||d.flash>.05,'#ff6d43']
    const temp=['TEMP',d.heat>75,amber]
    const telltales=portrait?[temp,alarm,latched]:[['BUS',true,'#b4d6c3'],['RCS',d.rpm>2||d.power>0,cyan],
      temp,alarm,['PROX',d.feet<=20&&!d.locked,amber],latched]
    c.save()
    c.scale(6/telltales.length,1)
    for(let i=0;i<telltales.length;i++){
      const [name,active,hue]=telltales[i],x=(i+.5)*1024/6
      bar(x-79,263,158,50,active?hue+'46':'#212428')
      text(name,x,301,37,active?hue:'#73746e','center')
    }
    c.restore()
    map.needsUpdate=true
  }
  return {map,paint}
}

export function cockpit(){
  const room=new T.Scene(),eye=new T.PerspectiveCamera(60,1,.05,4),frame=new T.Group()
  room.add(frame)
  const display=instruments(),grain=finish()
  // Reflect the actual side displays in the canopy. The struts occlude the glass.
  const reflection=new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    uniforms:{screenMap:{value:display.map},dust:{value:grain},direction:{value:new T.Vector3()},
      head:{value:new T.Vector2()}},
    vertexShader:`
      varying vec2 v;
      void main(){
        v=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 v;
      uniform sampler2D screenMap,dust;
      uniform vec3 direction;
      uniform vec2 head;
      void main(){
        vec2 p=v-vec2(.5,.32)+head;
        float side=abs(p.x);
        vec2 q=vec2(.5+sign(p.x)*(side-.083)*1.47,.84-(p.y-.18*side)*3.71);
        float fade=smoothstep(.12,.22,side)*(1.-smoothstep(.366,.435,side))*
          smoothstep(.22,.39,q.y)*(1.-smoothstep(.89,1.,q.y));
        vec3 ghost=vec3(0.);
        if(fade>0.){
          vec2 off=vec2(.0028,.006);
          ghost=.25*(texture2D(screenMap,q-off).rgb+texture2D(screenMap,q+off).rgb+
            texture2D(screenMap,q+vec2(-off.x,off.y)).rgb+texture2D(screenMap,q+vec2(off.x,-off.y)).rgb);
        }
        float edge=smoothstep(.14,.41,side);
        float shine=max(0.,dot(normalize(vec3((v-.5)*vec2(2.4,1.9),-.75)),direction));
        float flecks=1.-smoothstep(.17,.57,texture2D(dust,v*vec2(3.2,2.1)).r);
        vec3 scatter=vec3(.86,.91,1.)*(.018+flecks*.17)*(.28*edge+shine*shine);
        gl_FragColor=vec4(scatter+sqrt(ghost)*fade*.096,1.);
      }`
  })
  const glass=new T.Mesh(new T.PlaneGeometry(4,2.5),reflection)
  glass.position.z=-.42
  frame.add(glass)
  const paint=new T.MeshPhongMaterial({vertexColors:true,map:grain,bumpMap:grain,bumpScale:.00044,
    specular:0x5b5751,specularMap:grain,shininess:24})
  const alloy=new T.MeshPhongMaterial({vertexColors:true,map:grain,bumpMap:grain,bumpScale:.00016,
    specular:0xbac8ca,shininess:62})
  const gasket=new T.MeshPhongMaterial({vertexColors:true,map:grain,specular:0x232627,shininess:13})
  const luminous=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
  const warning=new T.MeshBasicMaterial({toneMapped:false})
  const screens=new T.MeshPhongMaterial({color:0x090d11,emissiveMap:display.map,emissive:0xffffff,
    specular:0x141619,shininess:24,toneMapped:false})
  const {map,ctx}=surface(2048,1024)
  map.anisotropy=4
  const placard=new T.MeshPhongMaterial({map,emissiveMap:map,emissive:0x837668,alphaTest:.32})
  let cell=0
  const layers=new Map()
  const pose=new T.Object3D(),mount=new T.Object3D()
  const black=0x14181b,body=0x474b4d,lip=0x6a6d69,metal=0xa7aaa6,ivory=0xdad1b7
  const orange=0xffac52,blue=0x9bd4dd
  function place(x,y,z,rx=0,ry=0,rz=0){
    mount.position.set(x,y,z)
    mount.rotation.set(rx,ry,rz)
    mount.updateMatrix()
  }
  function add(shape,x,y,z,tint,material,rx=0,rz=0){
    const g=shape.index?shape.toNonIndexed():shape
    if(material.vertexColors){
      const p=g.attributes.position,n=g.attributes.normal
      const rgb=new T.Color(tint)
      const colors=new T.BufferAttribute(new Float32Array(p.count*3),3)
      for(let i=0;i<p.count;i++){
        const sharpest=Math.max(Math.abs(n.getX(i)),Math.abs(n.getY(i)),Math.abs(n.getZ(i)))
        const wear=material===paint?.21*(1-sharpest):0
        colors.setXYZ(i,rgb.r+wear,rgb.g+wear,rgb.b+wear)
        const depth=p.getZ(i)
        g.attributes.uv.setXY(i,p.getX(i)*3+depth+x,p.getY(i)*3+depth+y)
      }
      g.setAttribute('color',colors)
    }
    pose.position.set(x,y,z)
    pose.rotation.set(rx,0,rz)
    pose.updateMatrix()
    g.applyMatrix4(pose.matrix)
    g.applyMatrix4(mount.matrix)
    if(!layers.has(material))layers.set(material,[])
    layers.get(material).push(g)
  }
  function box(x,y,z,w,h,d,color,radius=0,material=paint){
    const g=radius?new RoundedBoxGeometry(w,h,d,1,radius):new T.BoxGeometry(w,h,d)
    add(g,x,y,z,color,material)
  }
  // The labels share one atlas and are fixed to the surrounding metalwork.
  function stencil(text,x,y,z,w,h,color='#e7e2c9',angle=0){
    const row=Math.floor(cell/8),col=cell++%8
    ctx.save()
    ctx.translate(256*col+128,64*row+32)
    ctx.fillStyle=color
    ctx.textAlign='center'
    ctx.font='bold 52px monospace'
    ctx.scale(238/ctx.measureText(text).width,1)
    ctx.fillText(text,0,18)
    ctx.restore()
    const plane=new T.PlaneGeometry(w,h)
    const uv=plane.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,(uv.getX(i)+col)/8,(uv.getY(i)+15-row)/16)
    add(plane,x,y,z,ivory,placard,0,angle)
  }
  function socket(x,y,z,r,d,tint,sides=12){
    add(new T.CylinderGeometry(r,r,d,sides),x,y,z,tint,alloy,Math.PI/2)
  }
  function screw(x,y,z){
    socket(x,y,z,.014,.003,black)
    socket(x,y,z+.003,.010,.005,metal,8)
    add(new T.BoxGeometry(.012,.0025,.001),x,y,z+.006,black,gasket,0,13*(x+y))
  }
  function lamp(x,y,z,w,h,color){
    box(x,y,z,w+.009,h+.01,.009,black,0,gasket)
    box(x,y,z+.005,w,h,.003,color,0,color?luminous:warning)
  }
  function wire(points,r,color){
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    add(new T.TubeGeometry(curve,22,r,7),0,0,0,color,gasket)
  }
  // A recessed, dark central screen leaves space for the interactive guidance.
  place(0,0,0)
  box(0,-.93,-.15,4.7,.98,.22,black,.04,gasket)
  box(0,-.47,-.085,4.4,.095,.15,body,.026)
  box(0,-.77,0,1.22,.72,.16,body,.035)
  box(0,-.772,.076,1.135,.638,.035,black,.027,gasket)
  box(0,-.42,.02,1.16,.065,.185,body,.015)
  box(0,-.459,.103,1.1,.017,.013,lip)
  box(0,-.423,.110,.491,.032,.011,black,.006,gasket)
  for(let i=-13;i<=13;i++)box(.017*i,-.422,.116,.005,.025,.004,body)
  for(const side of [-1,1]){
    for(const x of [.265,.529])screw(side*x,-.42,.114)
    for(let i=0;i<5;i++){
      const y=-.517-i*.095
      box(side*.538,y,.107,.041,.08,.019,black,.006,gasket)
      box(side*.538,y,.12,.028,.064,.021,body,.005)
      lamp(side*.538,y+.018,.132,.013,.008,i===0?orange:i===4?0:blue)
    }
  }
  box(0,1.155,-.02,4.7,.444,.17,body,.03)
  box(0,.944,-.014,3.7,.048,.075,black,.01,gasket)
  box(0,.982,.078,3.55,.037,.025,lip,.008)
  box(0,.923,.011,1.77,.066,.081,metal,.012)
  box(0,.924,.056,1.708,.044,.017,black,.006,gasket)
  for(let i=-6;i<=6;i++)screw(i*.133,.924,.066)
  box(0,.897,.054,.805,.104,.09,body,.014)
  box(0,.897,.096,.771,.079,.014,black,.006,gasket)
  const rail=new T.PlaneGeometry(.69,.055)
  const tex=rail.attributes.uv
  for(let i=0;i<tex.count;i++)tex.setY(i,tex.getY(i)*.2)
  add(rail,0,.897,.105,ivory,screens)
  for(const s of [-1,1])screw(s*.369,.897,.104)
  for(const side of [-1,1]){
    // Pillars and routed antenna and heater cabling behind the handrails.
    place(side*1.182,.23,-.025,-.05,0,side*.314)
    box(0,0,-.068,.235,1.82,.122,black,.018,gasket)
    box(0,0,0,.175,1.78,.11,lip,.016)
    box(0,0,.051,.157,1.78,.042,body,.014)
    box(-side*.076,0,.067,.009,1.78,.014,metal,0,alloy)
    box(0,0,.074,.081,1.74,.01,black,0,gasket)
    for(const s of [-1,1]){
      add(new T.CylinderGeometry(.013,.013,1.78,10),s*.022,0,.086,s>0?black:lip,gasket)
      wire([[s*.04,.79,.055],[s*.036,.62,.107],[s*.013,.42,.122],
        [s*.014,.08,.104],[s*.042,-.13,.098],[s*.022,-.36,.097]],.007,s>0?0x987c56:0x495c68)
    }
    for(const y of [-.64,-.25,.17,.59]){
      box(0,y,.102,.142,.048,.028,lip,.008)
      box(0,y,.116,.073,.035,.015,metal,.005,alloy)
      for(const x of [-.052,.052])screw(x,y,.117)
    }
    box(0,.367,.12,.101,.224,.036,black,.013,gasket)
    box(0,.367,.14,.08,.208,.008,lip,.004)
    stencil(side<0?'CANOPY  HEAT':'AUX  CIRCUIT',0,.368,.146,.166,.031,'#e5e3d6',-side*Math.PI/2)
    box(0,-.45,.107,.164,.196,.064,black,.014,gasket)
    box(0,-.45,.139,.149,.182,.014,body,.006)
    lamp(0,-.399,.148,.115,.032,0)
    stencil(side<0?'ALARM':'FAULT',0,-.399,.156,.095,.032)
    lamp(0,-.446,.149,.114,.009,orange)
    for(let i=-2;i<=2;i++)add(new T.BoxGeometry(.012,.036,.004),i*.024,-.503,.15,0xd78d3e,paint,0,-.52)
    place(side*1.647,.21,.03,.075,0,side*.145)
    box(side*.414,0,-.061,.692,2.52,.146,black,.02,gasket)
    box(side*.16,0,.026,.10,2.52,.048,body,.015)
    box(0,0,0,.185,1.83,.21,black,.025,gasket)
    box(-side*.08,0,.09,.056,1.83,.08,lip,.013)
    box(-side*.081,-.823,.031,.276,.14,.12,body,.018)
    box(-side*.142,-.823,.097,.097,.08,.019,black,.008,gasket)
    screw(-side*.007,-.818,.113)
    wire([[0,.81,.04],[-side*.03,.42,.154],[0,-.07,.164],[-side*.01,-.42,.154],
      [-side*.12,-.57,.156],[-side*.16,-.81,.056]],.023,body)

    // Independent attitude and docking displays with their own angled brows.
    place(side*.92,-.637,.008,-.15,-side*.22)
    box(0,-.106,-.063,.838,.71,.13,body,.026)
    box(0,.231,-.015,.817,.065,.144,black,.015,gasket)
    box(0,.226,.059,.79,.026,.011,lip,.004)
    box(0,.226,.066,.379,.043,.005,black)
    stencil(side<0?'ATTITUDE CONTROL':'DOCKING RADAR',0,.226,.07,.316,.036)
    for(const x of [-.21,.21])screw(x,.226,.066)
    box(0,0,.01,.766,.411,.059,lip,.021)
    box(0,0,.034,.749,.386,.034,black,.017,gasket)
    box(0,0,.045,.663,.34,.028,body,.014)
    box(0,0,.059,.636,.314,.008,black,0,gasket)
    const glass=new T.PlaneGeometry(.605,.286,16,8)
    const uv=glass.attributes.uv
    for(let i=0;i<uv.count;i++){
      const x=uv.getX(i),y=uv.getY(i)
      glass.attributes.position.setZ(i,.004*Math.sin(Math.PI*x)*Math.sin(Math.PI*y))
      uv.setXY(i,(x+(side>0?1:0))/2,.2+y*.8)
    }
    glass.computeVertexNormals()
    add(glass,0,0,.064,ivory,screens)
    for(const x of [-.346,.346]){
      for(const y of [-.166,.166])screw(x,y,.052)
      for(let i=-2;i<=2;i++){
        box(x,i*.052,.056,.031,.035,.02,i===2?ivory:lip,.005)
        box(x,i*.052,.067,.016,.004,.002,black)
      }
    }
    box(0,-.264,.017,.766,.116,.041,black,.014,gasket)
    box(0,-.348,.016,.745,.026,.014,black,.004,gasket)
    for(let i=-16;i<=16;i++)box(.022*i,-.348,.025,.004,.022,.005,body)
    const names=side<0?['GYR','RCS','NAV','ATT','TRIM','ROLL','AUTO']:['AUX','PA','RF','LOCK','ARM','TEST','PWR']
    for(let i=-3;i<=3;i++){
      const x=i*.083
      const cap=i===-2&&side>0?0x8e291b:i===3&&side<0?0xa5742d:i%3?body:lip
      box(x,-.264,.045,.079,.087,.027,black,.007,gasket)
      box(x,-.264,.059,.069,.076,.029,cap,.007)
      box(x,-.245,.074,.035,.006,.003,black)
      stencil(names[i+3],x,-.275,.076,.049,.023)
    }
    for(const s of [-1,1]){
      const x=s*.332
      socket(x,-.26,.043,.04,.022,metal)
      socket(x,-.26,.067,.032,.038,black,16)
      const theta=.6+1.6*s
      add(new T.BoxGeometry(.005,.022,.003),x-.015*Math.sin(theta),-.26+.015*Math.cos(theta),.087,ivory,paint,0,theta)
    }

    place(side*1.415,-.69,.035,-.15,-side*.265)
    box(0,0,0,.205,.57,.10,body,.019)
    for(let i=0;i<4;i++){
      const y=.188-i*.129
      box(.009,y,.054,.156,.113,.013,black,.006,gasket)
      socket(-.015,y,.071,.04,.022,metal,6)
      socket(-.015,y,.082,.03,.021,black)
      add(new T.CylinderGeometry(.012,.008,.075,10),-.015,y,.116,metal,alloy,1.08+i%2*.9)
      add(new T.CylinderGeometry(.016,.016,.031,10),-.015,y+(i%2?-.022:.026),.158,i===2?0xa02b1d:ivory,paint,1.08+i%2*.9)
      lamp(.056,y,.065,.018,.062,i===1?0:i===2?orange:blue)
    }
  }

  for(const [material,parts] of layers){
    const mesh=new T.Mesh(mergeGeometries(parts),material)
    mesh.castShadow=material===paint||material===alloy||material===gasket
    mesh.receiveShadow=material.isMeshPhongMaterial
    frame.add(mesh)
  }
  const key=new T.DirectionalLight(0xffe6bc,3)
  key.castShadow=true
  key.shadow.mapSize.set(1024,1024)
  key.shadow.normalBias=.0014
  key.shadow.bias=-.0001
  const shade=key.shadow.camera
  Object.assign(shade,{near:.08,far:7,top:1.75,bottom:-1.75,left:-1.7,right:1.7})
  shade.updateProjectionMatrix()
  const alarm=new T.PointLight(0xff3610,0,3.1)
  alarm.position.set(-.54,.21,.75)
  const spill=new T.PointLight(0xadc2db,.36,2.4)
  spill.position.set(.13,-.41,.63)
  const ambient=new T.HemisphereLight(0xcbe0ff,0x897761,.89)
  room.add(key,alarm,spill,ambient)
  return function draw(renderer,d){
    const {clientWidth:w,clientHeight:h}=renderer.domElement
    if(!w||!h)return
    const a=w/h
    if(eye.aspect!==a){
      eye.aspect=a
      eye.updateProjectionMatrix()
      shade.right=Math.max(1.7,a*1.12)
      shade.left=-shade.right
      shade.updateProjectionMatrix()
    }
    frame.scale.x=a/1.6
    const t=d.time,move=d.steady?0:.001+d.shake*.012
    const dx=(d.look?.x||0)*Math.min(1,a/1.6),dy=d.look?.y||0
    eye.position.set(Math.sin(t*21)*move-dx*.09,Math.sin(t*29)*move+dy*.06,Math.sqrt(3)+Math.sin(t*2)*4*move)
    eye.rotation.set(dy*.08,dx*.14,Math.sin(t*17)*move*.65)
    const light=d.daylight??1
    reflection.uniforms.direction.value.set(d.sunX,d.sunY,d.sunZ).multiplyScalar(light)
    reflection.uniforms.head.value.set(dx*.09,dy*.1)
    key.position.set(d.sunX??Math.cos(d.roll),d.sunY??Math.sin(d.roll),d.sunZ??.67).normalize().multiplyScalar(3.55)
    key.intensity=4*light+d.flash*4.8
    ambient.intensity=.44+.48*light
    const pulse=d.alarm*(d.steady?.68:.64+.36*Math.sin(t*6))
    warning.color.setRGB(.075+pulse,.007+pulse*.052,.004)
    alarm.intensity=pulse*1.68
    display.paint(d,a<1)
    renderer.clearDepth()
    renderer.render(room,eye)
  }
}
