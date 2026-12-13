import * as T from 'three'
import {impact,lock} from './mission.mjs'
import {clamp,mix,pins} from './flight.mjs'
import {rescue} from './rescue.js'
import {cockpit} from './cockpit.js'
import {station} from './station.js'
import {shuttle} from './shuttle.js'
import {sky} from './sky.js'
import {shutter} from './shutter.js'
import {airlock} from './airlock.js'

const smooth=T.MathUtils.smoothstep,rad=Math.PI/180
const vector=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const forward=vector(0,0,1)
const sun=vector(.89,.43,.38).normalize()
const studioSun=vector(.62,.54,.99).normalize()
const hatch=vector(12.3,12.3,5.6),port=vector(0,0,4.52)

// Cuts are made on sounds or when the pilot needs to see a specific instrument.
const edit=[
  [0,'cabin'],[8.46,'seal'],[15.6,'interlock'],[23.6,'shoulder'],[32,'cabin'],
  [43.18,'engines'],[48.6,'cabin'],[59.32,'override'],[68,'witness'],[74.18,'release'],[79.45,'breach'],
  [82.78,'silence'],[87.63,'cabin'],[100.8,'chase'],[109,'cabin'],
  [119.7,'scan'],[126.42,'cabin'],[133.18,'scan'],[139.8,'cabin'],
  [149.5,'chase'],[153.9,'cabin'],[166.7,'engines'],[175.44,'cabin'],
  [188.3,'rendezvous'],[195.2,'cabin'],[208.7,'wing'],[215.2,'cabin'],
  [220.6,'axial'],[226,'cabin'],[237.4,'profile'],[246.34,'cabin'],
  [251.6,'couple'],[258.8,'pin'],[264.1,'couple'],[270.6,'unwind'],
  [279,'cabin'],[288.18,'side'],[297.82,'ignition'],[305,'cabin'],
  [309,'burn'],[315.84,'rise'],[327.8,'cabin'],[334.2,'reveal'],
  [341.6,'cabin'],[350,'fall'],[354.32,'cabin'],[371,'glide'],
  [390.46,'cabin'],[399.6,'horizon']
]
function shotAt(s,view){
  const t=s.time
  if(view==='cockpit')return 'cabin'
  if(view==='director'){
    if(s.lesson)return s.phase==='capture'?'couple':'cabin'
    if(s.phase==='seal'&&!s.scanned&&t<15.6||s.phase==='recover'&&!s.level)return 'cabin'
    if(s.phase==='pursuit'&&t>=153.9&&!s.centered)return 'cabin'
    return edit.findLast(([start])=>start<=t)[1]
  }
  if(t<impact-4)return 'shoulder'
  if(t<87.63)return 'silence'
  if(t<188.3||s.phase==='trim')return 'chase'
  if(t<246.34)return 'rendezvous'
  if(t<270.6)return 'couple'
  if(t<297.82)return 'side'
  if(t<315.84)return 'burn'
  if(t<334.2)return 'rise'
  if(t>=371&&t<390.46)return 'glide'
  return t<399.6?'fall':'horizon'
}

function lightRig(scene,wheel,ship,touch){
  const key=new T.DirectionalLight(0xffeed9,6.2),rim=new T.DirectionalLight(0xbdd9ff,1.8)
  const earth=new T.HemisphereLight(0x6a7281,0x94b6e2,.55)
  key.castShadow=true
  Object.assign(key.shadow.camera,{near:1,far:240})
  key.shadow.radius=1.1
  const size=touch?1024:2048
  key.shadow.mapSize.set(size,size)
  const beacon=new T.PointLight(0xb8deff,2.8,5)
  beacon.position.z=5.8
  wheel.add(beacon)
  const blast=new T.PointLight(0xffb769,0,35)
  blast.position.set(12.3,12.3,7)
  const heat=new T.DirectionalLight(0xff5b19,0)
  heat.position.set(-1,-3,-1)
  scene.add(key,key.target,rim,earth,blast,heat)
  return function lights(s,shot,flash,descent,abyss){
    const menu=shot==='menu',close=shot==='couple'||shot==='pin'
    const follow=shot==='engines'||shot==='chase'||shot==='shoulder'
    const hatchShot=shot==='seal'||shot==='breach'
    if(close)key.target.position.copy(port)
    else if(hatchShot)key.target.position.copy(hatch)
    else key.target.position.lerpVectors(wheel.position,ship.position,menu?.36:follow?.66:.14)
    key.position.copy(menu?studioSun:sun).multiplyScalar(110).add(key.target.position)
    const extent=menu?34:close?5:hatchShot?12:follow?clamp(s.feet*.29+11,25,82):clamp(21+s.feet*.05,22,44)
    key.shadow.normalBias=extent*.00038
    key.shadow.bias=-.000003-extent*.00000072
    const shadow=key.shadow.camera
    if(shadow.right!==extent){
      shadow.left=shadow.bottom=-extent
      shadow.right=shadow.top=extent
      shadow.updateProjectionMatrix()
    }
    earth.position.set(.2,1,0)
    rim.position.set(-.38,-.88,-1)
    key.intensity=6.1-abyss*5.45
    earth.intensity=.49-descent*.11-abyss*.27
    heat.intensity=descent*1.98
    rim.color.setHex(abyss>.1?0xffcb93:0xbdd9ff)
    rim.intensity=1.68+abyss*7.2
    blast.intensity=flash*840
    beacon.intensity=s.locked?1.3:s.matched?2.75:1.75
    beacon.color.setHex(s.matched?0xc2ffe8:0xb8deff)
    scene.environmentIntensity=.54-.34*abyss
  }
}

export function director(canvas,touch){
  const renderer=new T.WebGLRenderer({canvas,antialias:!touch,powerPreference:'high-performance'})
  const gl=renderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info')
  const software=!!info&&/SwiftShader|llvmpipe|Software Adapter/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  renderer.autoClear=false
  renderer.shadowMap.enabled=!software
  renderer.shadowMap.type=T.PCFShadowMap
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.13
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.04,600)
  const stars=sky(scene,sun,software),wheel=station(),ship=shuttle(),lensFX=software?null:shutter(renderer,touch)
  scene.add(wheel,ship)
  const lights=lightRig(scene,wheel,ship,touch),pose=rescue(scene,wheel,ship),inside=cockpit(),hatchCam=airlock()
  // CPU rasterizers keep the same meshes, cameras and controls on a smaller buffer.
  if(software){
    scene.environment=null
    scene.traverse(({material:m})=>{
      if(m?.map)m.map.anisotropy=1
      if(m?.isMeshStandardMaterial)m.bumpMap=m.roughnessMap=null
    })
  }
  function resize(){
    camera.aspect=stars.aspect.value=innerWidth/innerHeight
    const longest=Math.max(innerWidth,innerHeight)
    const ratio=software?Math.min(1,512/longest):touch?Math.min(1.25,devicePixelRatio,1280/longest):
      Math.min(1.6,devicePixelRatio,2200/innerWidth)
    renderer.setDrawingBufferSize(innerWidth,innerHeight,ratio)
  }
  resize()
  window.addEventListener('resize',resize)
  function frame(from,to,fov,bank=0,cx=.5,cy=.46,trackAxis=false){
    camera.focus=from.distanceTo(to)
    camera.position.copy(from)
    camera.up.set(0,1,0)
    if(trackAxis)camera.up.applyAxisAngle(forward,bank)
    camera.lookAt(to)
    if(!trackAxis)camera.rotateZ(bank)
    camera.fov=fov
    camera.updateProjectionMatrix()
    camera.projectionMatrix.elements[8]=1-2*cx
    camera.projectionMatrix.elements[9]=2*cy-1
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    camera.updateMatrixWorld()
  }

  return function draw(s,options){
    const {menu,clock,view,steady,pilot,look}=options
    const a=camera.aspect,portrait=a<=1,scale=Math.min(1,a)
    const t=s.time,shot=menu?'menu':shotAt(s,view),pov=shot==='cabin'
    const {shipAngle}=pose(s,steady,menu)
    const age=t-impact
    const flash=age<0?0:Math.exp(-age*3.1)
    const air=smooth(t,149,190)*(1-smooth(t,299,321))
    const abyss=smooth(t,330,334.2)
    const alarm=t<8.46?0:t<35||t>354.3&&t<390.46?1:air*.53
    const shock=flash+Math.exp(-Math.abs(t-lock)*3)
    const shake=steady?0:clamp(.17*Math.abs(s.thrust)+.08*Math.abs(s.jet)+shock+.12*air+.19*smooth(t,209,221)*(1-smooth(t,235,248)),0,1)
    const {sin,cos}=Math
    const anchor=t<impact?hatch:port
    const deck=ship.position.clone()
    const world=vector(0,0,0)
    const lens=portrait?8:0
    const spin=s.roll*rad
    const standoff=1/Math.max(.61,scale)
    // Keep both ends of a lateral approach in view on tall screens.
    const span=portrait?Math.min(3.6,1.23/a):1
    stars.time.value=menu?clock:t
    stars.descent.value=air
    stars.abyss.value=abyss
    const {x:ox,y:oy,vx,vy}=s.orbit
    const flyby=smooth(t,340.48,361)
    stars.zoom.value=mix(.62,1.35,smooth(t,332,390))*(1+flyby*clamp((1.75-oy)*.15,-.12,.15))
    stars.offset.value.set(-.21*scale,.06)
    ship.visible=!pov
    wheel.visible=true
    const cabinLine=t<impact?1-smooth(t,35,43):0
    switch(shot){
    case 'menu':{
      const short=portrait&&innerHeight<680
      const tight=1-smooth(innerWidth,720,1220)
      const k=portrait?Math.min(short?.49:.6,a*.96):Math.min(1,a*.64)
      wheel.position.set(portrait?1.5:11.5*a,portrait?short?12.85:12:4,0)
      wheel.scale.setScalar(k)
      wheel.rotation.set(-.31,-.57,.28-clock*.036)
      ship.scale.setScalar(portrait?Math.min(short?.34:.4,a*.69):.75-.127*tight)
      ship.position.set(portrait?-4.5*a:2+2.42*tight,(portrait?short?2.36:1.55:-3.47)+.09*sin(clock*.53),45)
      ship.rotation.set(.37,-.67,-.23)
      frame(vector(0,0,70),world,43,0,.5,.5)
      break
    }
    case 'cabin':{
      const eye=deck.add(vector(0,.64,-.94).applyQuaternion(ship.quaternion))
      const target=anchor.clone()
      const range=eye.distanceTo(target)
      if(t<impact){
        target.x+=s.x*range*.026*cabinLine
        target.y+=s.y*range*.026*cabinLine
        target.lerp(port,smooth(t,39,76)*.39)
      }else if(t<195.8){
        target.x+=s.x*range*.022
        target.y+=s.y*range*.022
      }else if(t<203.16){
        target.x-=(3-s.yaw)*range*.033
      }
      // The pilot looks over the coaming at the horizon after the vehicle locks.
      if(t>=lock){
        const lift=smooth(t,lock,lock+6)
        const turn=smooth(t,311,326)
        const offset=vector(3.7*lift,7*lift,-2+turn*10).applyAxisAngle(forward,shipAngle)
        target.lerp(eye.clone().add(offset),lift)
      }
      if(abyss>0){
        stars.offset.value.set(.01,.1+(1.6-oy)*.091*flyby)
        if(t>354)stars.zoom.value*=.85
      }
      const fov=t<impact?61:t<180?52:t<203?68:76
      frame(eye,target,fov+lens,shipAngle+.36*flyby*Math.atan2(vy,vx),.5,.412,true)
      break
    }
    case 'seal':
      frame(vector(20-.49*(t-8.46),8.8+.46*(t-8.46),15-.58*(t-8.46)),hatch,39+lens,.14,.53,.42)
      break
    case 'interlock':
    case 'override':
    case 'release':{
      if(shot==='interlock'){
        const push=smooth(t,15.6,24)
        frame(vector(-.76+.56*push,.38-.21*push,2.4-.92*push),vector(.096,-.092,.1),47+lens,.093-.06*push)
      }else if(shot==='override'){
        const slide=smooth(t,59.32,68)
        frame(vector(1.43-slide*.88,-.49+.45*slide,1.22),vector(.71-.68*slide,-.055,.15),46+lens,-.084)
      }else{
        const push=smooth(t,74.18,79.45)
        frame(vector(-.85+.22*push,-.28,1.39-.52*push),vector(-.085,.1,.22),43+lens,.26-.18*push)
      }
      camera.rotateX(look.y)
      camera.rotateY(look.x)
      lensFX?.begin()
      hatchCam(renderer,camera,t,steady)
      lensFX?.expose(camera,s,shot,steady)
      return {shot,pov,insert:true}
    }
    case 'shoulder':
    case 'chase':{
      const d=(portrait?17:10)+1.4*sin(t*.26)
      const eye=deck.clone().add(vector(2.4*scale*scale*sin(t*.11),2.65,d))
      const focus=anchor.clone()
      if(s.phase==='seal'||s.phase==='pursuit'){
        const f=eye.distanceTo(anchor)*.023
        focus.add(vector(s.x*f,s.y*f,0))
      }
      if(s.phase==='trim')focus.x-=(3-s.yaw)*eye.distanceTo(anchor)*.033
      frame(eye,focus,48+lens,shot==='chase'?shipAngle:.055,.5,.412)
      break
    }
    case 'witness':
      frame(vector(-31+sin(t*.19)*4,18,37*span),vector(7*scale,6*scale,0),49,.25,.48,.48)
      break
    case 'engines':
      frame(deck.clone().add(vector(-4.3,2,6+sin(t*.57))),deck,50+lens,-.18,.54,.51)
      break
    case 'breach':{
      const kick=steady?0:Math.max(age,0)
      frame(vector(4-kick*1.6,17+kick*.61,14-age*.58+kick*4),hatch,44+lens,-.16-.24*kick,.54,.45)
      break
    }
    case 'silence':
      frame(vector(-29,13,52*span+Math.max(age,0)*2),vector(6*scale,5*scale,0),41,.12,.48,.44)
      break
    case 'scan':
      frame(vector(13+4*sin(t*.38),-6,64*standoff),world,46,.05,.5,.42)
      break
    case 'rendezvous':{
      const gap=s.feet*.3048
      const arc=smooth(t,188.3,196)
      const eye=vector(-(13+gap*.67)*span,3.4-arc*3.1,10+gap*.58-arc*4)
      frame(eye,vector(0,0,7.2+gap*.5),46+lens,-.09-.13*arc,.464,.463)
      break
    }
    case 'wing':{
      // The boom rides the starboard wing as the pilot accelerates into the roll.
      const eye=ship.localToWorld(vector(5.12,2.1,3.67))
      frame(eye,ship.localToWorld(vector(.42,.89,-3.75)),68+lens,shipAngle,.45,.5,true)
      break
    }
    case 'axial':{
      const push=smooth(t,220.6,226)
      frame(vector(3.2-push*1.2,2.4,22-push*4),port,44+lens,-.12,.56,.395)
      break
    }
    case 'profile':{
      const slide=smooth(t,237.4,246.34)
      frame(vector(8.7*span,1.7-slide*3.7,5.6+slide*4),vector(0,0,6.12),49+lens,.09+.23*slide,.53,.46)
      break
    }
    case 'unwind':{
      const pull=smooth(t,270.6,279)
      frame(vector(3.8+pull*20,-1.7-pull*7,(15+pull*46)*standoff),port,48+lens,.14,.51,.44)
      break
    }
    case 'couple':
    case 'pin':{
      const macro=shot==='pin'
      const move=smooth(t,251.6,258.8),last=smooth(t,264.1,270.6)
      const travel=smooth(t,258.8,264.1)
      const eye=macro?vector(1.7,-1.15+travel*1.72,6.45-travel*.8):
        vector((-6.3+move*2-last*2.7)*standoff,1.75-move*1.3-last*1.55,7.6-move*.8+last*1.1)
      const target=macro?vector(.22,0,4.87):vector(0,0,5.71-move*.28+last*.58)
      if(!steady)eye.applyAxisAngle(forward,shipAngle)
      frame(eye,target,macro?44:55+lens,shipAngle,.54,.445,true)
      break
    }
    case 'side':
      frame(vector(-14*standoff,5,15+2*sin(t*.35)),port,49,-.18,.53,.44)
      break
    case 'ignition':{
      const tilt=smooth(t,297.82,305)
      frame(vector(-4.2-tilt*7,1.6+tilt*3,(14+tilt*2)*standoff),vector(0,0,9),58+lens,-.36+tilt*.23,.49,.45)
      break
    }
    case 'burn':
      frame(vector(16*standoff+sin(t*.5)*3,-5,19+7*smooth(t,298,315)),vector(0,0,6),46,.25+s.vector*.04,.54,.435)
      break
    case 'rise':{
      const travel=smooth(t,315.84,335)
      frame(vector(-25,13,28+travel*65*standoff),world,42,.14-travel*.2,.54,.46)
      break
    }
    case 'glide':{
      const progress=smooth(t,371,390.46)
      const distance=(170+125*progress)*standoff
      stars.offset.value.set(-.04*scale,.012)
      frame(vector(-distance,distance*(.22-progress*.3),distance*(.67-.47*progress)),world,
        46,.13+Math.atan2(vy,vx),clamp(.53+ox*.17,.15,.86),clamp(.5-oy*.146,.17,.8))
      break
    }
    case 'reveal':
    case 'fall':
    case 'horizon':{
      const end=shot==='horizon',f=smooth(t,399.6,418)
      const k=end?mix(1.35,.86,f):stars.zoom.value
      stars.zoom.value=k
      const dist=(end?mix(76,225,f):130-26*cos(t*.12))*standoff
      const pan=(t-334)*.037
      frame(vector(dist*cos(pan),dist*.22,dist*(.7+.3*sin(pan))),world,46,
        -.41+sin(t*.067)*.23,portrait?.69:.76-.14*f,portrait?.625:.54-.15*f)
      break
    }
    }
    if(!menu){
      camera.rotateY(look.x+shake*.009*sin(t*34))
      camera.rotateX(look.y+shake*.012*cos(t*41))
      camera.updateMatrixWorld()
    }
    const zoomFactor=camera.projectionMatrix.elements[5]*.5
    stars.look.value.set(menu?0:-look.x*zoomFactor,menu?0:look.y*zoomFactor)
    lights(s,shot,flash,air,abyss)
    lensFX?.begin()
    renderer.clear()
    renderer.render(scene,camera)
    lensFX?.expose(camera,s,shot,steady)
    if(pov){
      const localSun=sun.clone().transformDirection(camera.matrixWorldInverse)
      inside(renderer,{time:t,rpm:s.rpm,target:s.locked?0:s.target,feet:s.feet,yaw:s.yaw,x:s.x,y:s.y,
        sunX:localSun.x,sunY:localSun.y,sunZ:localSun.z,daylight:1-abyss,steady,look,
        offset:pins(s),grip:s.grip,
        heat:air*98,power:100*Math.abs(s.thrust),alarm,flash:steady?0:flash,shake,
        roll:steady?0:spin,locked:s.locked,label:s.phase,pilot})
    }
    const position=anchor.clone().project(camera)
    return {shot,pov,tx:(1+position.x)/2,ty:(1-position.y)/2,
      offsetX:stars.offset.value.x-stars.look.value.x,offsetY:stars.offset.value.y-stars.look.value.y}
  }
}
