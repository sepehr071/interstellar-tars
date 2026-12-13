import * as T from 'three'
import {hardware} from './hardware.js'

function hullTexture() {
  const sheet = document.createElement('canvas')
  sheet.width = sheet.height = 1024
  const c = sheet.getContext('2d')
  let seed = 12
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  c.fillStyle = '#363c42'
  c.fillRect(0,0,1024,1024)
  for(let y=0;y<1024;y+=128){
    for(let x=0;x<1024;){
      const w=rand()<.6?64:128
      const gray=185+Math.floor(rand()*70)
      c.fillStyle='rgb('+[gray,gray,gray]+')'
      c.fillRect(x+1,y+1,w-2,126)
      c.fillStyle='#484a50'
      for(const i of [6,w-8])for(const j of [6,120])c.fillRect(x+i,y+j,2,2)
      if(rand()<.24)for(let i=0;i<5;i++)c.fillRect(x+12,y+15+5*i,25,2)
      if(rand()<.2)c.strokeRect(x+16,y+62,w-32,40)
      x+=w
    }
  }
  c.fillStyle='#0002'
  for(let i=0;i<95000;i++)c.fillRect(rand()*1024,rand()*1024,1,1+rand()*5)
  const map=new T.CanvasTexture(sheet)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=4
  return map
}

export const panels=hullTexture()

// The forward blanket and the charred underside have different seams and surface finishes.
function skinMap(tiles){
  const c=document.createElement('canvas')
  c.width=c.height=1024
  const p=c.getContext('2d')
  let seed=1329
  const rand=()=>(seed=seed*16807%2147483647)/2147483647
  p.fillStyle=tiles?'#2a2a2a':'#555'
  p.fillRect(0,0,1024,1024)
  const h=tiles?32:128
  for(let y=0;y<1024;y+=h){
    for(let x=0;x<1024;){
      const w=tiles?32:Math.min(1024-x,rand()<.4?128:rand()<.34?256:64)
      const tone=Math.round(tiles?155+rand()*99:174+rand()*67)
      p.fillStyle='rgb('+[tone,tone,tone]+')'
      p.fillRect(x+1,y+1,w-(tiles?1:2),h-(tiles?1:2))
      p.fillStyle='#fffb'
      p.fillRect(x+1,y+1,w-2,1)
      if(!tiles){
        const patina=p.createLinearGradient(x,y,x+w,y+h)
        const stain=rand()<.25?'#1d130f68':'#23242732'
        for(const [f,c] of [[0,stain],[.08,'#0906040d'],[.45,'#fffaed20'],[.9,'#24252607'],[1,stain]])patina.addColorStop(f,c)
        p.fillStyle=patina
        p.fillRect(x+1,y+1,w-2,h-2)
        p.strokeStyle='#0002'
        p.setLineDash([2,3])
        p.strokeRect(x+4,y+4,w-8,h-8)
        p.setLineDash([])
        if(rand()<.19){
          p.fillStyle='#0008'
          for(let k=0;k<6;k++)p.fillRect(x+12,y+10+4*k,14,2)
        }else if(rand()<.28){
          p.strokeStyle='#13100f7f'
          p.strokeRect(x+w/2-21,y+49,42,29)
          p.fillStyle='#0007'
          p.fillRect(x+w/2+6,y+61,9,4)
        }
        for(const i of [6,w-9])for(const j of [7,h-8]){
          p.fillStyle='#0008'
          p.fillRect(x+i,y+j,2,2)
        }
      }
      x+=w
    }
  }
  for(let n=0;n<115000;n++){
    p.fillStyle=n%3?'#24191124':'#ffffff4d'
    p.fillRect(rand()*1024,rand()*1024,1,1+rand()**8*19)
  }
  const map=new T.CanvasTexture(c)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=4
  return map
}

function insignia(){
  const c=document.createElement('canvas')
  c.width=512
  c.height=1024
  const p=c.getContext('2d')
  p.textAlign='center'
  for(const [i,t] of ['07','07','APOGEE','NO STEP','◀  RESCUE','AUX   04','///  HOT','L–07'].entries()){
    p.font=i<2?'900 150px Arial':'bold 92px monospace'
    p.fillStyle=i===1||i===6?'#ebe8d8':i===4?'#c9491f':'#161a1e'
    p.fillText(t,256,i*128+(i<2?117:95),490)
    if(i<2)p.clearRect(0,i*128+60,512,5)
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}

export function shuttle(){
  const ship=new T.Group()
  const white=0xe6e1d5,ivory=0xc4c2b9,chalk=0x9ea0a0,iron=0x565960
  const black=0x222326,seal=0x101217,alloy=0x97928b,copper=0x89553a,orange=0xc45c2f
  const half=Math.PI/2,tau=Math.PI*2
  const blanket=skinMap(false),tiles=skinMap(true)
  function batch(options){
    return hardware(new T.MeshStandardMaterial({vertexColors:true,...options}))
  }
  const paint=batch({map:blanket,bumpMap:blanket,bumpScale:.004,roughness:.76,roughnessMap:blanket,metalness:.14})
  const heat=batch({map:tiles,bumpMap:tiles,bumpScale:.003,roughness:.97,roughnessMap:tiles,metalness:.08})
  const trim=batch({roughness:.4,roughnessMap:blanket,metalness:.72})
  const enamel=batch({roughness:.52,metalness:.23})
  const glass=batch({roughness:.085,metalness:.74,emissive:0x0b141a,envMapIntensity:2,side:T.DoubleSide})
  const ink=batch({map:insignia(),alphaTest:.3,roughness:.64})
  const lamps=hardware(new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}))
  const fire=new T.MeshStandardMaterial({color:0x453731,roughness:.77,emissive:0x9bcfff,emissiveIntensity:0})
  const throat=hardware(fire)
  ship.userData.setPower=level=>{fire.emissiveIntensity=level*level*8}

  function box(layer,color,x,y,z,w,h,d,roll=0,pitch=0,yaw=0){
    layer.part(new T.BoxGeometry(w,h,d).rotateX(pitch).rotateZ(roll).rotateY(yaw),color,x,y,z)
  }
  function mark(i,x,y,z,w,h,bank=0,heading=0){
    const g=new T.PlaneGeometry(w,h).rotateZ(heading).rotateX(-half).rotateZ(bank)
    const uv=g.attributes.uv
    for(let j=0;j<uv.count;j++)uv.setY(j,(7-i+uv.getY(j))/8)
    ink.part(g,0xffffff,x,y,z)
  }
  function lathe(layer,c,x,y,profile,n=48){
    const outline=profile.map(([r,z])=>new T.Vector2(r,z))
    layer.part(new T.LatheGeometry(outline,n).rotateX(half),c,x,y,0)
  }
  function pipe(c,a,b,r){
    const from=new T.Vector3(...a),to=new T.Vector3(...b)
    const dir=to.clone().sub(from)
    const g=new T.CylinderGeometry(r,r,dir.length(),8)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize()))
    trim.part(g,c,...from.lerp(to,.5).toArray())
  }
  function facets(layer,color,vertices){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(vertices.length/3*2),2))
    g.computeVertexNormals()
    layer.part(g,color,0,0,0)
  }
  // Loft chamfered sections through z, half width, lower and upper elevations.
  function shell(layer,color,profile,x=0){
    const verts=[]
    const section=[[1,.24],[1,.68],[.96,.76],[.71,.98],[.65,1],[-.65,1],[-.71,.98],[-.96,.76],[-1,.68],[-1,.24],[-.78,.02],[-.71,0],[.71,0],[.78,.02]]
    let prev
    for(const [z,r,a,b] of profile){
      const ring=section.map(([u,v])=>[x+u*r,a+(b-a)*v,z])
      if(prev){
        for(let i=0;i<ring.length;i++){
          const j=(i+1)%ring.length
          verts.push(...prev[i],...prev[j],...ring[j],...ring[j],...ring[i],...prev[i])
        }
      }else{
        for(let i=1;i<ring.length-1;i++)verts.push(...ring[0],...ring[i+1],...ring[i])
      }
      prev=ring
    }
    for(let i=1;i<prev.length-1;i++)verts.push(...prev[0],...prev[i],...prev[i+1])
    facets(layer,color,verts)
  }
  function pane(a,b,c,d){
    facets(glass,0x20384b,[...a,...b,...c,...c,...d,...a])
  }

  shell(heat,black,[[-4.74,.39,-.56,.075],[-4.12,.68,-.70,.18],[-2.81,1.08,-.83,.24],
    [-1.22,1.67,-.975,.28],[.26,2.1,-.97,.25],[2.99,2.12,-.94,.04],[4.12,1.68,-.72,.04]])
  shell(paint,ivory,[[-4.66,.44,-.32,.11],[-3.61,.91,-.31,.38],[-2.19,1.19,-.25,.55],
    [-.4,1.42,-.26,.68],[1.3,1.74,-.31,.58],[3.62,1.75,-.4,.46]])
  shell(paint,white,[[-4.52,.38,-.01,.16],[-3.64,.72,.05,.43],[-3.47,.85,.1,.45]])
  lathe(trim,iron,0,-.24,[[.436,-4.76],[.484,-4.677],[.493,-4.623],[.475,-4.589],[.476,-4.46]])
  lathe(enamel,ivory,0,-.24,[[.485,-4.669],[.497,-4.656],[.497,-4.611],[.484,-4.605]])
  for(let i=0;i<20;i++){
    const a=tau*i/20
    box(trim,i%5===0?copper:alloy,.479*Math.cos(a),-.24+.479*Math.sin(a),-4.556,.082,.054,.103,a)
  }
  // The pressurized deck rises above the sloping ceramic nose.
  const canopy=[[-3.67,.75,.088,.43],[-3.48,.8,.108,.54],[-2.16,1.03,.15,1.214],
    [-1.39,1.057,.18,1.242],[-.61,1.052,.22,1.15]]
  shell(heat,seal,canopy)
  shell(paint,white,[[-1.28,1.059,.192,1.241],[-1.21,1.078,.19,1.27],
    [-.67,1.083,.18,1.263],[.24,1.056,.22,1.082],[.91,1,.25,.961]])
  for(const s of [-1,1]){
    // Fit each window to its pressure shell face, leaving a continuous gasket.
    for(let i=1;i<=2;i++){
      const corner=(u,v,t)=>{
        const [z,w,a,b]=canopy[i].map((p,j)=>T.MathUtils.lerp(p,canopy[i+1][j],t))
        return [s*(w*u+.004),a+(b-a)*v+.008,z]
      }
      if(i===1)pane(corner(.05,1,.075),corner(.596,1,.075),corner(.596,1,.94),corner(.05,1,.94))
      // Match the shell's diagonal on the twisted chamfer beside the windshield.
      const shoulder=(u,t)=>{
        const [x,y,z]=corner(.96-.25*u,.76+.22*u,t)
        const [,w,a,b]=canopy[i], [,w1,a1,b1]=canopy[i+1]
        const weight=Math.min(u,t)-u*t
        return [x-s*.25*(w1-w)*weight,y+.22*(b1-a1-b+a)*weight,z]
      }
      const A=shoulder(.925,.075),B=shoulder(.075,.075),C=shoulder(.075,.925),D=shoulder(.925,.925)
      pane(B,C,D,A)
      pipe(iron,A,D,.012)
      pipe(iron,B,C,.014)
      pipe(iron,C,D,.012)
      pane(corner(1.002,.429,.2),corner(1.002,.642,.2),corner(1.002,.642,.89),corner(1.002,.429,.89))
    }
    pipe(iron,[s*.536,.54,-3.48],[s*.676,1.221,-2.16],.015)
    pipe(black,[s*.81,.38,-3.45],[s*1.045,.91,-2.16],.026)
    pipe(alloy,[s*.84,.28,-3.43],[s*1.092,.47,-2.35],.031)
    pipe(iron,[s*.871,.305,-3.43],[s*1.12,.493,-2.35],.012)
    for(let i=0;i<3;i++)box(trim,iron,s*(.795+i*.115),.291+i*.086,-3.38+i*.494,.197,.082,.049,0,0,s*.225)
    box(heat,black,s*1.074,.678,-.927,.037,.395,.395)
    box(trim,iron,s*1.095,.678,-.927,.017,.336,.336)
    for(let i=-2;i<3;i++)box(enamel,black,s*1.109,.68+i*.055,-.927,.019,.027,.29)
    const yaw=s*Math.atan(.47/1.05)
    box(trim,iron,s*.691,-.072,-4.119,.053,.138,.676,0,0,yaw)
    box(enamel,seal,s*.719,-.072,-4.132,.016,.105,.597,0,0,yaw)
    for(let i=-3;i<=3;i++){
      box(trim,i===-3?copper:alloy,s*(.725+.032*i),-.072,-4.139+i*.071,.025,.076,.022,0,0,yaw)
    }
    pipe(alloy,[s*.539,-.166,-4.438],[s*.864,-.156,-3.755],.021)
    pipe(iron,[s*.495,-.35,-4.511],[s*.826,-.375,-3.795],.021)
    for(let j=0;j<4;j++)box(trim,black,s*(.564+.071*j),-.267,-4.357+.152*j,.045,.244,.045,0,0,yaw)
  }
  box(heat,black,0,.285,-4.072,.403,.043,.654,0,-.295)
  box(trim,alloy,0,.318,-4.081,.368,.034,.587,0,-.295)
  for(let i=-1;i<=1;i++)box(enamel,i?seal:orange,i*.113,.342,-4.09,.076,.021,.449,0,-.295)
  pipe(iron,[0,.56,-3.455],[0,1.219,-2.165],.032)
  mark(2,0,1.274,-.974,1.06,.174)

  // A removable equipment spine runs down the centre of the thrust frame.
  shell(trim,iron,[[.12,.68,.01,1.086],[1.24,.655,.012,1.05],[3.8,.59,-.34,.9],[4.42,.482,-.28,.68]])
  shell(heat,black,[[.17,.668,.05,1.104],[.48,.67,.05,1.157],[1.2,.69,.05,1.151],[1.43,.638,.05,1.064]])
  enamel.box(white,0,1.141,.839,.747,.082,.699,.038)
  trim.box(iron,0,1.184,.832,.635,.019,.586)
  paint.box(ivory,0,1.199,.825,.569,.019,.53)
  mark(7,0,1.212,.834,.477,.136)
  enamel.box(seal,0,1.016,2.59,.746,.102,2.13)
  for(let i=0;i<14;i++){
    box(trim,i%4===0?ivory:chalk,0,1.084,1.622+i*.143,.645,.035,.149,0,.49)
  }
  for(const s of [-1,1]){
    pipe(alloy,[s*.41,1.014,1.398],[s*.41,1.014,3.713],.046)
    pipe(copper,[s*.538,1.016,1.44],[s*.538,.941,3.72],.024)
    for(let j=0;j<4;j++)box(trim,black,s*.46,1.023,1.536+j*.68,.209,.124,.061)
    enamel.box(ivory,s*.281,.785,3.965,.412,.12,.329,.024)
  }
  trim.box(iron,0,.208,4.418,.823,.532,.136,.052)
  enamel.box(seal,0,.208,4.483,.743,.461,.054,.024)
  for(let i=-2;i<=2;i++)box(trim,alloy,0,.194+.075*i,4.531,.604,.034,.102,0,.42)
  for(const s of [-1,1]){
    lamps.drum(0xffcc89,.298*s,.524,4.448,.046,.107)
    pipe(copper,[s*.44,-.138,4.457],[s*.44,.529,4.429],.023)
  }
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(64,64,0,64,64,64)
  gradient.addColorStop(0,'#ffffff')
  gradient.addColorStop(.24,'#7ad9ffcb')
  gradient.addColorStop(.47,'#328fff51')
  gradient.addColorStop(1,'#166eff00')
  ctx.fillStyle = gradient
  ctx.fillRect(0,0,128,128)
  const glow = new T.SpriteMaterial({map:new T.CanvasTexture(canvas), blending:T.AdditiveBlending, depthWrite:false,toneMapped:false})
  for(const s of [-1,1]){
    function wing(layer,c,outline,y,d,bank=0,offset=0){
      const shape=new T.Shape(outline.map(([x,z])=>new T.Vector2(s*x,-z)))
      const edge=Math.min(.028,d*.31)
      const g=new T.ExtrudeGeometry(shape,{depth:d,bevelSegments:1,bevelThickness:edge,bevelSize:edge})
      layer.part(g.rotateX(-half).rotateZ(s*bank),c,s*offset,y,0)
    }
    wing(heat,black,[[.68,-3.53],[1.14,-3.03],[2.67,-.88],[4.399,2.067],[4.361,3.575],[1.38,3.593]],-.409,.373)
    wing(paint,ivory,[[.916,-3.039],[2.408,-.878],[4.156,2.107],[4.193,3.462],[1.496,3.398]],-.038,.12)
    wing(enamel,orange,[[3.616,1.296],[3.77,1.557],[3.77,3.318],[3.616,3.316]],.104,.013)
    wing(heat,black,[[2.287,-.63],[2.537,-.219],[2.983,1.938],[2.612,2.085]],.092,.064)
    wing(enamel,white,[[2.37,-.343],[2.45,-.184],[2.888,1.829],[2.698,1.857]],.166,.021)
    for(let i=0;i<3;i++){
      const span=2.549+i*.632
      const z=3.503+i*.124
      wing(heat,seal,[[span-.298,3.38],[span+.286,3.38],[span+.286,z+.41],[span-.298,z+.324]],-.354,.242)
      wing(paint,i===1?ivory:chalk,[[span-.272,3.415],[span+.256,3.415],[span+.256,z+.399],[span-.272,z+.312]],-.12,.084)
      box(trim,iron,s*span,-.088,3.428,.62,.161,.14)
      box(trim,black,s*span,-.031,3.748,.09,.133,.547)
      pipe(alloy,[s*span,.122,3.239],[s*span,.039,3.765],.037)
    }
    mark(3,s*3.294,.112,3.058,.464,.115)
    enamel.box(iron,s*3.233,.107,1.847,.478,.068,1.076,.032)
    for(let i=0;i<10;i++)box(trim,black,s*3.233,.153,1.422+i*.094,.387,.019,.084,0,.51)
    // Reaction-control blisters at the extreme tips carry both axial and roll jets.
    const tip=s*4.371
    shell(heat,black,[[1.774,.127,-.188,.141],[2.225,.154,-.343,.273],[3.991,.147,-.297,.257],[4.158,.104,-.209,.131]],tip)
    shell(paint,ivory,[[2.124,.142,-.065,.218],[2.67,.163,-.075,.289],[3.546,.151,-.053,.258]],tip)
    lathe(trim,alloy,tip,0,[[.067,1.797],[.088,1.724],[.116,1.724],[.131,1.839]],18)
    heat.drum(seal,tip,0,1.813,.084,.085)
    trim.drum(iron,tip,0,3.803,.115,.35,true)
    trim.part(new T.CylinderGeometry(.104,.104,.529,16),iron,tip,0,3.8)
    for(const k of [-1,1]){
      enamel.part(new T.CylinderGeometry(.074,.074,.037,16),seal,tip,k*.258,3.8)
      trim.drum(seal,tip+k*.153,0,3.803,.071,.052,true)
    }
    lamps.drum(s<0?0xff4b2d:0x50eac5,tip,0,4.169,.06,.062)
    // Canted stabilizers with a black high-temperature leading edge and hinged rudder.
    const bank=1.02,root=1.913
    wing(heat,black,[[0,.087],[.307,.543],[1.637,2.666],[1.672,3.926],[.037,3.811]],.469,.17,bank,root)
    wing(paint,white,[[.321,.866],[1.525,2.8],[1.528,3.591],[.31,3.505]],.449,.206,bank,root)
    wing(enamel,orange,[[1.212,2.329],[1.334,2.522],[1.334,3.562],[1.212,3.556]],.408,.278,bank,root)
    wing(trim,iron,[[.324,3.635],[1.51,3.71],[1.51,3.926],[.324,3.851]],.435,.249,bank,root)
    for(const k of [-1,1]){
      const gap=k>0?.229:-.047
      mark(0,s*(root+.889*Math.cos(bank)-gap*Math.sin(bank)),.469+.889*Math.sin(bank)+gap*Math.cos(bank),
        2.958,.669,.406,s*bank+(k<0?Math.PI:0),-s*k*half)
    }
    enamel.box(black,s*2.15,.501,1.911,.267,.267,2.178,.054)
    const x=s*1.35
    shell(heat,seal,[[-2.139,.185,-.341,.225],[-1.064,.6,-.614,.62],[.566,.889,-.82,.909],
      [3.435,.972,-.971,.975],[3.912,.931,-.929,.926]],x)
    shell(paint,ivory,[[-2.009,.231,-.202,.277],[-.929,.64,-.206,.706],[-.12,.816,-.241,.947],
      [.585,.875,-.191,1.036]],x)
    shell(paint,white,[[.632,.896,-.239,1.025],[.75,.91,-.259,1.059],[1.566,.942,-.267,1.063]],x)
    shell(paint,white,[[1.599,.951,-.305,1.067],[2.637,.968,-.309,1.062],[2.814,.959,-.309,1.056]],x)
    shell(paint,ivory,[[2.865,.964,-.34,1.057],[3.224,.971,-.34,1.051],[3.4,.938,-.34,.997]],x)
    enamel.box(black,x+s*.174,1.048,2.218,.66,.097,.714,.043)
    trim.box(alloy,x+s*.174,1.099,2.218,.588,.041,.65,.022)
    heat.box(seal,x+s*.174,1.13,2.218,.524,.029,.565)
    for(let i=0;i<6;i++)box(trim,iron,x+s*.174,1.162,2.014+i*.081,.508,.016,.072,0,.49)
    for(const k of [-1,1]){
      const dx=x+k*.537
      pipe(k===s?iron:alloy,[dx,1.015,.788],[dx,1.018,3.456],.052)
      for(let j=0;j<3;j++)box(trim,copper,dx,1.035,.822+j*1.16,.129,.094,.069)
    }
    mark(s<0?5:3,x,1.068,1.158,.658,.196)
    enamel.box(seal,s*2.313,.338,2.228,.048,.329,.934,.018)
    for(let i=0;i<7;i++)box(trim,iron,s*2.346,.338,1.859+i*.123,.065,.282,.084,0,0,s*.44)
    enamel.box(black,s*2.281,.356,1.132,.074,.372,.581,.031)
    enamel.box(ivory,s*2.318,.356,1.132,.04,.329,.532,.018)
    mark(4,s*2.342,.385,1.132,.415,.098,-s*half,s*half)
    box(trim,iron,s*2.344,.284,1.132,.027,.063,.151)
    enamel.box(black,s*2.314,.338,3.083,.067,.267,.369,.028)
    mark(6,s*2.351,.338,3.083,.313,.094,-s*half,s*half)
    // A ribbed copper expansion joint connects the cold service bay to the hot bell.
    lathe(trim,iron,x,0,[[.935,3.382],[1.004,3.488],[1.007,3.555],[.956,3.631],[.947,3.815],[.918,3.996],[.875,4.049],[.711,4.049]])
    for(let j=0;j<4;j++)trim.part(new T.TorusGeometry(.964,.026,6,48),j%2?copper:alloy,x,0,3.618+j*.065)
    lathe(enamel,orange,x,0,[[.968,3.856],[.968,3.917],[.964,3.921]])
    lathe(trim,black,x,0,[[.817,4.034],[.762,4.149],[.652,4.208],[.598,4.225]])
    lathe(trim,iron,x,0,[[.597,4.071],[.606,4.246],[.751,4.622],[.876,4.918],[.869,4.978],[.843,5.002],[.781,5.002],[.758,4.974],[.764,4.906]])
    lathe(trim,0x35312f,x,0,[[.77,4.916],[.49,4.416],[.376,4.242],[.329,4.144],[.295,4.147]])
    lathe(trim,copper,x,0,[[.334,4.14],[.374,4.176],[.352,4.209],[.319,4.2],[.317,4.16]])
    for(let i=0;i<5;i++){
      const z=4.477+i*.096
      trim.part(new T.TorusGeometry(.489+(z-4.416)*.56,.008,4,48),i===4?copper:seal,x,0,z)
    }
    for(let i=0;i<28;i++){
      const a=i/28*tau
      const cx=Math.cos(a),cy=Math.sin(a)
      trim.part(new T.BoxGeometry(.046,.124,.699).rotateY(.372).rotateZ(a),i%4===0?alloy:iron,x+.764*cx,.764*cy,4.625)
      box(trim,alloy,x+.85*cx,.85*cy,4.944,.074,.147,.079,a)
      box(trim,i%4===1?copper:alloy,x+.859*cx,.859*cy,4.018,.116,.085,.169,a)
      trim.part(new T.BoxGeometry(.012,.017,.552).rotateY(.511).rotateZ(a),black,x+.624*cx,.624*cy,4.666)
      if(i%4===0){
        pipe(copper,[x+.889*cx,.889*cy,4.045],[x+.692*cx,.692*cy,4.326],.024)
        box(trim,alloy,x+.698*cx,.698*cy,4.343,.084,.093,.132,a)
      }
    }
    throat.drum(0xffffff,x,0,4.118,.317,.085)
    trim.drum(iron,x,0,4.168,.177,.054)
    trim.drum(black,x,0,4.203,.104,.035)
    trim.part(new T.TorusGeometry(.253,.012,6,40),copper,x,0,4.166)
    const jet=new T.Sprite(glow)
    jet.position.set(x,0,5.08)
    jet.scale.setScalar(5.3)
    const spill=new T.PointLight(0x61bcff,2.8,2.5)
    spill.position.set(x,0,5.48)
    ship.add(jet,spill)
  }

  for(const layer of [paint,heat,trim,enamel,glass,ink,lamps,throat]){
    const mesh=layer.assembly()
    // Keep seam density consistent on differently sized panels and angled wings.
    if(layer===heat||layer===paint){
      const {position:p,normal:n,uv}=mesh.geometry.attributes
      const scale=layer===heat?.213:.194
      for(let i=0;i<p.count;i+=3){
        const x=Math.abs(n.getX(i)+n.getX(i+1)+n.getX(i+2))
        const y=Math.abs(n.getY(i)+n.getY(i+1)+n.getY(i+2))
        const z=Math.abs(n.getZ(i)+n.getZ(i+1)+n.getZ(i+2))
        for(let j=i;j<i+3;j++){
          uv.setXY(j,(x>y&&x>z?p.getY(j):p.getX(j))*scale,
            (z>x&&z>y?p.getY(j):p.getZ(j))*scale)
        }
      }
    }
    if(layer===lamps||layer===ink)mesh.castShadow=false
    ship.add(mesh)
  }
  return ship
}
