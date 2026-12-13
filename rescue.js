import * as T from 'three'
import {hardware} from './hardware.js'
import {impact} from './mission.mjs'
import {clamp,mix} from './flight.mjs'
import {panels} from './shuttle.js'

const smooth=T.MathUtils.smoothstep, rad=Math.PI/180

function collar(wheel,ship){
  const steel=0x8e989e,enamel=0xf6f1db,copper=0xf77a30,black=0x25292e
  const finish=new T.MeshStandardMaterial({vertexColors:true,metalness:.53,roughness:.38,
    map:panels,bumpMap:panels,bumpScale:.0015})
  const {part,assembly,box,drum}=hardware(finish)
  // The ship's flange seats behind the six hooks before the draw-in stroke.
  for(const [z,r,d,c] of [[-4.88,.49,.36,steel],[-4.74,.512,.04,black],
    [-4.78,.5,.035,enamel],[-5.01,.57,.12,copper],[-5.065,.571,.02,steel],
    [-5.10,.47,.09,black]])drum(c,0,-.24,z,r,d)
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12,x=Math.cos(a),y=Math.sin(a)
    drum(black,.534*x,-.24+.534*y,-4.946,.018,.018)
    part(new T.CylinderGeometry(.013,.013,.012,6).rotateX(Math.PI/2),steel,.534*x,-.24+.534*y,-4.934)
    part(new T.BoxGeometry(.012,.036,.094).rotateZ(a),i%4?steel:black,.511*x,-.24+.511*y,-4.872)
  }
  for(let i=0;i<6;i++)part(new T.TorusGeometry(.489,.012,6,64),i%2?steel:black,0,-.24,-4.74+i*.03)
  ship.add(assembly())

  box(black,0,0,-.22,.19,.153,.54,.018)
  box(steel,0,0,-.065,.225,.196,.229,.017)
  box(copper,0,0,.014,.235,.198,.064,.012)
  box(black,0,0,.061,.214,.188,.048,.009)
  box(enamel,0,-.122,.053,.138,.119,.054,.009)
  box(black,0,-.16,.031,.127,.039,.019)
  for(const side of [-1,1]){
    drum(steel,side*.075,0,-.31,.039,.62)
    drum(black,side*.075,0,-.19,.049,.12)
    drum(enamel,side*.075,0,-.178,.05,.024)
    drum(black,side*.116,0,-.067,.073,.018,true)
    drum(steel,side*.126,0,-.067,.052,.016,true)
    drum(enamel,side*.136,0,-.067,.024,.008,true)
    part(new T.CylinderGeometry(.017,.017,.007,6).rotateZ(Math.PI/2),black,side*.142,0,-.067)
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4
      drum(black,side*.135,.04*Math.sin(a),-.067+.04*Math.cos(a),.006,.006,true)
    }
    for(const y of [-.066,.066]){
      drum(steel,side*.079,y,.086,.013,.012)
      part(new T.CylinderGeometry(.007,.007,.002,6).rotateX(Math.PI/2),black,side*.079,y,.093)
    }
    box(steel,side*.078,-.119,.053,.015,.072,.062)
    for(let j=0;j<7;j++)drum(j%2?black:steel,side*.074,0,-.26-j*.018,.047,.012)
  }
  for(let j=0;j<5;j++)box(steel,0,.097,-.155+j*.029,.135,.009,.012)
  for(let j=-2;j<=2;j++)part(new T.BoxGeometry(.012,.036,.004).rotateZ(-.45),j===0?copper:enamel,j*.031,-.052,.086)
  const arm=assembly()
  // The return lines bend above the radial rails as the carriages travel inward.
  for(const side of [-1,1]){
    const path=new T.CatmullRomCurve3([[.08,0,-.22],[.14,.135,-.19],[.146,.52,-.43],[.075,1,-1]]
      .map(([x,y,z])=>new T.Vector3(x*side,y,z)))
    part(new T.TubeGeometry(path,24,.013,8),side>0?0xaf4b23:0x22262b,0,0,0)
  }
  const lines=assembly()
  box(black,0,0,0,.255,.128,.071,.015)
  for(const side of [-1,1]){
    drum(steel,side*.078,0,.028,.029,.034)
    drum(black,side*.078,0,.047,.015,.008)
    box(steel,side*.113,0,.009,.021,.111,.066)
  }
  const base=assembly()
  const glass=new T.BoxGeometry(.114,.042,.01)
  const fingers=[]
  for(let i=0;i<6;i++){
    const swivel=new T.Group(),finger=arm.clone(),cable=lines.clone(),slide=base.clone()
    const lamp=new T.Mesh(glass,new T.MeshBasicMaterial({toneMapped:false}))
    lamp.position.set(0,.026,.089)
    finger.add(lamp)
    swivel.rotation.z=i*Math.PI/3
    swivel.add(finger,cable,slide)
    wheel.add(swivel)
    fingers.push({finger,lamp,cable,slide})
  }
  return s=>{
    for(const [i,{finger,lamp,cable,slide}] of fingers.entries()){
      const grip=smooth(s.grip*6-i,0,1)
      lamp.material.color.setHex(grip===1?0x73ffbf:s.armed?0xff922c:0x50342b).multiplyScalar(grip===1?2.45:1)
      const reach=s.pressure===1?s.feet*.3048+.09:.365*s.pressure
      finger.position.set(0,mix(1.11,.456,grip),mix(4.28,4.52,s.armed)+reach)
      finger.rotation.x=.15*(1-grip)
      slide.position.set(0,finger.position.y,4.525)
      cable.visible=s.pressure>.2
      cable.position.copy(finger.position)
      cable.scale.set(1,1.34-finger.position.y,Math.max(.09,finger.position.z-4.41))
    }
  }
}

function thrusters(ship){
  const glow=ship.children.find(part=>part.isSprite).material
  // Integrate light through a freely expanding exhaust volume, including end-on views.
  const volume=new T.CylinderGeometry(3.2,.95,10,20).rotateX(Math.PI/2).translate(0,0,5)
  const gas=new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`
      varying vec3 entry,ray;
      void main(){
        entry=position;
        ray=position-(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 entry,ray;
      void main(){
        vec3 dir=normalize(ray);
        float cap=(dir.z>0.?10.-entry.z:entry.z)/max(.0001,abs(dir.z));
        float a=max(.00001,dot(dir.xy,dir.xy)),b=dot(dir.xy,entry.xy);
        float wall=(sqrt(max(0.,b*b+a*(10.24-dot(entry.xy,entry.xy))))-b)/a;
        float stride=min(wall,cap)/16.;
        vec3 light=vec3(0.);
        for(int i=0;i<16;i++){
          vec3 q=entry+dir*(float(i)+.5)*stride;
          float expansion=.63+.188*q.z;
          float r=dot(q.xy,q.xy)/(expansion*expansion);
          float density=exp(-3.1*r-.44*q.z);
          float core=exp(-q.z*.83-1.6*r);
          light+=density*(vec3(.18,.48,1.3)+core*vec3(3.7,3.8,3.75));
        }
        gl_FragColor=vec4(light*stride,1.);
      }`
  })
  const pods=[]
  function plume(x,y,z,ry,width,length){
    const jet=new T.Mesh(volume,gas)
    jet.position.set(x,y,z)
    jet.rotation.y=ry
    jet.scale.set(width,width,length)
    ship.add(jet)
    pods.push({jet,length})
  }
  for(const sign of [-1,1]){
    plume(1.35*sign,0,4.99,0,1,1.28)
    plume(4.38*sign,0,1.72,Math.PI,.17,.47)
    plume(4.37*sign,0,3.8,Math.PI/2,.15,.37)
  }
  return (s,t,menu)=>{
    const main=s.thrust>0
    const retro=s.thrust<0
    const power=menu?.27:main?1:.015
    ship.userData.setPower(power)
    glow.opacity=power*.59
    for(const [index,{jet,length}] of pods.entries()){
      const side=index<3?-1:1
      const kind=index%3
      jet.visible=kind===0?!!main:kind===1?retro:!!s.jet
      if(!jet.visible)continue
      if(kind===2){
        const yaw=s.phase==='trim'
        if(yaw)jet.visible=side===Math.sign(s.jet)
        // A roll uses opposite jets. A course correction fires both in parallel.
        const angle=(s.phase==='gravity'?1:-side)*Math.sign(s.jet)
        jet.rotation.set(yaw?0:angle*Math.PI/2,yaw?side*Math.PI/2:0,0)
        jet.position.x=side*(yaw?4.54:4.37)
        jet.position.y=yaw?0:-.276*angle
      }
      jet.scale.z=length*(1+.051*Math.cos(71*t+side))
    }
    for(const part of ship.children){
      if(part.isSprite)part.scale.setScalar(2.1+1.9*power)
      if(part.isPointLight)part.intensity=1.97*power
    }
  }
}

function ejecta(scene){
  // Free particles keep their velocity after the parent wheel starts tumbling.
  const fragment=new T.Object3D()
  let seed=381
  const random=()=> (seed=seed*16807%2147483647)/2147483647
  const foil=new T.PlaneGeometry(1,1,7,5)
  const p=foil.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i)
    p.setXYZ(i,x+random()*.08,y+random()*.116,.11*random()+.21*Math.sin(y*5+x)*x)
  }
  foil.computeVertexNormals()
  const cable=new T.CatmullRomCurve3([[-.7,-.12,0],[-.38,.04,0],[.12,.024,.1],[.5,.18,0]].map(v=>new T.Vector3(...v)))
  const hull=new T.MeshStandardMaterial({map:panels,metalness:.42,roughness:.51})
  const silver=new T.MeshStandardMaterial({side:T.DoubleSide,metalness:.75,roughness:.29,flatShading:true})
  const fragments=[
    new T.InstancedMesh(foil,silver,72),
    new T.InstancedMesh(new T.CylinderGeometry(.036,.054,1,8),hull,27),
    new T.InstancedMesh(new T.TubeGeometry(cable,8,.021,5),hull,16),
    new T.InstancedMesh(new T.BoxGeometry(1,.052,.57),hull,39)
  ]
  const items=fragments.flatMap(mesh=>{
    mesh.frustumCulled=false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(mesh)
    return Array.from({length:mesh.count},(_,i)=>{
      const size=.057+random()**3*1.6
      mesh.setColorAt(i,new T.Color([0x555862,0x939698,0xf0f0ef,0xb6b8bf,0xd18a46][i%5]))
      const vx=random()*7-5.3,vy=random()*6-3.9,vz=.6+random()*9
      return {mesh,i,vx,vy,vz,size,spin:random()*2}
    })
  })
  return t=>{
    const a=t-impact
    const visible=a>=0&&a<65
    for(const mesh of fragments)mesh.visible=visible
    if(!visible)return
    for(const {mesh,i,vx,vy,vz,size,spin} of items){
      fragment.position.set(12.3+vx*a,12.3+vy*a,2+vz*a)
      fragment.rotation.set(i+a*.63,i+spin*a,-spin*a*.43)
      fragment.scale.set(size,(.46+spin*.42)*size,size)
      fragment.updateMatrix()
      mesh.setMatrixAt(i,fragment.matrix)
    }
    for(const mesh of fragments)mesh.instanceMatrix.needsUpdate=true
  }
}

export function rescue(scene,wheel,ship){
  const couple=collar(wheel,ship),exhaust=thrusters(ship),spray=ejecta(scene)
  const nose=new T.Vector3(),down=new T.Vector3()
  return function pose(s,steady=false,menu=false){
    const t=s.time
    const handoff=smooth(t,impact+1,118)
    const port=smooth(t,147,180)
    const x=(11-1.6*smooth(t,0,40))*(1-handoff)+s.x*port*.56
    const y=8*(1-handoff)+s.y*port*.56
    const spin=-s.stationAngle*rad
    // A stabilized view tracks the rotating reference frame. Simulation RPM stays unchanged.
    const wheelAngle=steady?0:spin
    const shipAngle=steady?-s.bank*rad:-(s.roll+s.bank)*rad
    wheel.position.set(0,0,0)
    wheel.scale.setScalar(1)
    wheel.rotation.set(0,0,wheelAngle)
    wheel.userData.breach(t-impact,wheelAngle%(2*Math.PI),steady?0:s.target)
    ship.scale.setScalar(.54)
    const approach=t<195.8?0:(3-s.yaw)*smooth(t,195.8,196.08)
    ship.rotation.set(-.04*(1-handoff),(approach+.66*s.vector)*rad,shipAngle,'YXZ')
    if(s.locked)ship.rotation.y=0
    nose.set(x,y,4.52+s.feet*.3048)
    down.set(0,.24,5.145).multiplyScalar(.54).applyQuaternion(ship.quaternion)
    ship.position.copy(nose).add(down)
    if(t<impact){
      ship.position.x+=.1*Math.sin(t*.25)
      ship.position.y+=.16*Math.sin(t*.17)
    }
    // Separate the cabin from the blast plume during the first shock.
    if(t>=impact&&t<98)ship.position.z+=smooth(t,impact,86)*(1-smooth(t,86,98))*3.8
    couple(s)
    exhaust(s,t,menu)
    spray(t)
    return {wheelAngle,shipAngle}
  }
}
