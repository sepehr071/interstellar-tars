import * as T from 'three'
import {surface,finish} from './cockpit.js'
import {hardware} from './hardware.js'

const smooth=T.MathUtils.smoothstep,pi=Math.PI
const steel=0x868986,ink=0x202327,metal=0x43484d,ivory=0xdad7cc,orange=0xe34c1e

export function airlock(){
  const room=new T.Scene(),map=finish()
  const paint=new T.MeshStandardMaterial({vertexColors:true,metalness:.4,roughness:.43,
    map,bumpMap:map,bumpScale:.001})
  const {assembly,box,part,drum}=hardware(paint)
  function rim(r,z,size,tint){
    part(new T.TorusGeometry(r,size,12,80),tint,0,0,z)
  }
  function spoke(a,r,z,w,h,d,c){
    part(new T.BoxGeometry(w,h,d).rotateZ(a),c,-r*Math.sin(a),r*Math.cos(a),z)
  }
  function label(text,x,y,z,width,height,fg,bg){
    const {map,ctx:c}=surface(768,128)
    c.fillStyle=bg
    c.fillRect(0,0,768,128)
    c.fillStyle=fg
    c.textAlign='center'
    c.font='bold 92px monospace'
    c.fillText(text,384,96,731)
    const plate=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map,toneMapped:false}))
    plate.position.set(x,y,z)
    room.add(plate)
    return plate
  }
  function fastener(x,y,z,r){
    drum(ink,x,y,z,r,.004)
    drum(steel,x,y,z+.003,r*.78,.006)
    part(new T.BoxGeometry(r*1.12,r*.24,.0015).rotateZ((x-y)*7),ink,x,y,z+.006)
  }
  function gauge(x,y){
    const {map,ctx:c}=surface(256,256)
    c.translate(128,128)
    c.fillStyle='#252729'
    c.fillRect(-128,-128,256,256)
    for(let i=0;i<=40;i++){
      c.save()
      c.rotate((i-20)*.117)
      c.fillStyle=i>=32?'#ff602b':i<6?'#90bdb4':'#e0e1ca'
      c.fillRect(-2,-114,4,i%5?10:26)
      c.restore()
    }
    c.textAlign='center'
    c.fillStyle='#f0ead6'
    c.font='bold 34px monospace'
    c.fillText('ΔP',0,-32)
    c.font='bold 22px monospace'
    c.fillText('SEAL',0,72)
    drum(ink,x,y,.164,.114,.067)
    drum(steel,x,y,.195,.104,.033)
    drum(ink,x,y,.215,.095,.013)
    part(new T.TorusGeometry(.09,.005,8,48),ivory,x,y,.225)
    const dial=new T.Mesh(new T.CircleGeometry(.089,48),new T.MeshBasicMaterial({map}))
    dial.position.set(x,y,.222)
    const needle=new T.Mesh(new T.BoxGeometry(.005,.086,.004).translate(0,.026,0),
      new T.MeshBasicMaterial({color:0xffb05a}))
    needle.position.set(x,y,.226)
    drum(steel,x,y,.228,.011,.006)
    room.add(dial,needle)
    return needle
  }
  box(metal,0,0,-.24,6,5,.3)
  for(const side of [-1,1]){
    for(let i=0;i<4;i++){
      box(steel,side*(1.07+i*.23),0,-.04,.22,3,.18,.018)
      part(new T.CylinderGeometry(.036,.036,3,14),i%2?ink:ivory,side*(1.1+i*.142),0,.097)
      for(let j=-1;j<2;j++)box(metal,side*1.41,.63*j,.144,.78,.076,.064,.012)
    }
    for(let j=-1;j<=1;j++){
      box(metal,side*1.02,j*.38,.092,.19,.345,.115,.023)
      for(let k=-3;k<=3;k++)box(ink,side*1.02,j*.38+k*.04,.155,.14,.016,.018)
    }
  }
  for(const [r,z,d,c] of [[.989,-.056,.2,ink],[.946,.003,.138,steel],[.862,.045,.112,metal],
    [.759,.06,.106,ink],[.699,.095,.037,ivory],[.62,.105,.043,steel],[.572,.11,.046,ivory],
    [.256,.14,.043,metal],[.216,.168,.026,steel],[.182,.19,.013,ink]])drum(c,0,0,z,r,d)
  rim(.952,.054,.03,metal)
  rim(.881,.09,.019,ivory)
  rim(.768,.128,.037,steel)
  rim(.715,.113,.013,ink)
  rim(.63,.124,.009,metal)
  rim(.181,.191,.011,steel)
  for(let i=0;i<48;i++){
    const a=pi*i/24
    drum(ink,.914*Math.sin(a),.914*Math.cos(a),.083,.014,.026)
    if(i%2===0)fastener(.664*Math.sin(a),.664*Math.cos(a),.115,.012)
    spoke(a,.821,.11,.054,.04,.016,i%2?ink:0xf6a935)
    if(i%6===0){
      spoke(a,.483,.139,.029,.22,.025,steel)
      spoke(a,.804,.121,.113,.173,.035,ink)
      spoke(a,.792,.154,.095,.126,.041,steel)
    }
  }
  for(const side of [-1,1]){
    box(ink,side*.525,.007,.155,.054,.32,.052)
    for(const j of [-1,1])drum(metal,side*.525,j*.125,.22,.024,.153)
    part(new T.CylinderGeometry(.018,.018,.294,16),steel,side*.525,0,.285)
    for(let i=-6;i<=6;i++)part(new T.CylinderGeometry(.02,.02,.009,16),ink,side*.525,i*.014,.285)
    for(const j of [-1,1]){
      fastener(side*.525,j*.125,.297,.014)
      fastener(side*.226,.484+j*.039,.182,.007)
      fastener(.96+side*.143,.08+j*.297,.325,.01)
      part(new T.BoxGeometry(.062,.014,.017).rotateZ(j*.54),steel,side*.668,j*.241,.14)
    }
  }
  const needle=gauge(.351,-.309)
  room.add(assembly())
  box(metal,0,0,0,.24,.093,.027,.014)
  for(let i=-4;i<=4;i++)part(new T.BoxGeometry(.012,.061,.003).rotateZ(-.46),i%2?ink:0xf9a639,i*.023,0,.014)
  const stripes=assembly()
  stripes.rotation.z=pi/4
  stripes.position.set(-.347,.337,.164)
  room.add(stripes)
  box(metal,0,.484,.154,.515,.119,.052,.019)
  label('INNER AIRLOCK',0,.484,.181,.482,.084,'#dad8cd','#252725')
  box(ink,0,-.454,.162,.503,.133,.058,.018)
  const alert=label('SEAL FAULT',0,-.454,.193,.457,.089,'#ffb17a','#7f1206')
  box(ink,.96,.08,.23,.369,.687,.159,.036)
  box(steel,.96,.08,.306,.333,.652,.039,.017)
  box(ink,.96,.141,.327,.309,.401,.03,.017)
  label('OVERRIDE',.96,.28,.345,.257,.047,'#e1daca','#292d30')
  const inhibited=label('INHIBITED',.96,.193,.347,.245,.051,'#ff785f','#661303')
  const manual=label('MANUAL',.96,.193,.347,.245,.051,'#ffd3a0','#a92805')
  for(let j=-2;j<=2;j++)box(j===2?orange:steel,.96+j*.048,.045,.355,.034,.064,.029)
  drum(ink,.96,-.131,.332,.083,.05)
  drum(steel,.96,-.131,.357,.076,.026)
  drum(ink,.96,-.131,.371,.065,.016)
  for(const side of [-1,1]){
    box(steel,.96+side*.107,-.131,.378,.02,.159,.124,.009)
    for(let i=0;i<3;i++){
      const x=.96+side*(.04+i*.035),y=side<0?-.265:.424
      const points=[[x,y,.246],[x,y+side*.104,.24],[x+.25,y+side*.156,.161],[1.33+i*.038,y+side*.28,.184],[1.34+i*.042,side*1.6,.184]]
      const cable=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
      part(new T.TubeGeometry(cable,24,.013,6),[ink,0x743c26,metal][i],0,0,0)
    }
  }
  room.add(assembly())
  drum(ink,.96,-.131,.389,.044,.072)
  part(new T.CylinderGeometry(.054,.06,.028,48).rotateX(pi/2),orange,.96,-.131,.42)
  drum(0xb72d12,.96,-.131,.435,.047,.003)
  const button=assembly()
  room.add(button)

  box(steel,0,.714,.189,.078,.209,.046)
  box(ink,0,.647,.205,.086,.051,.035)
  drum(ivory,0,.746,.223,.022,.045)
  const latch=assembly(),locks=[]
  for(let i=0;i<8;i++){
    const carrier=new T.Group(),pin=latch.clone()
    carrier.rotation.z=i*pi/4
    carrier.add(pin)
    locks.push(pin)
    room.add(carrier)
  }

  rim(.301,.315,.026,orange)
  rim(.301,.299,.011,ink)
  for(let i=0;i<6;i++){
    const a=i*pi/3
    spoke(a,.177,.308,.038,.234,.032,metal)
    spoke(a,.235,.327,.021,.134,.009,ivory)
    drum(ink,.29*Math.cos(a+pi/2),.29*Math.sin(a+pi/2),.337,.014,.02)
  }
  drum(steel,0,0,.254,.082,.169)
  drum(ink,0,0,.325,.098,.053)
  drum(orange,0,0,.354,.074,.025)
  drum(steel,0,0,.373,.046,.023)
  box(ink,0,0,.386,.062,.009,.006)
  drum(ink,0,.294,.399,.025,.166)
  for(let j=0;j<12;j++)drum(metal,0,.294,.354+j*.01,.027,.006)
  drum(steel,0,.294,.487,.031,.023)
  fastener(0,.294,.499,.016)
  for(let i=0;i<6;i++)fastener(.06*Math.sin(i*pi/3),.06*Math.cos(i*pi/3),.368,.008)
  const wheel=assembly()
  room.add(wheel)

  const key=new T.DirectionalLight(0xffefd4,2.1)
  key.position.set(-1.6,2.41,1.96)
  key.castShadow=true
  key.shadow.mapSize.set(1024,1024)
  Object.assign(key.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.1,far:7})
  key.shadow.bias=-.00015
  key.shadow.normalBias=.001
  const alarm=new T.PointLight(0xff2a08,1.8,3.8)
  alarm.position.set(.88,.52,.94)
  const blue=new T.PointLight(0x85c7ff,.45,3)
  blue.position.set(-.74,-.45,.74)
  room.add(key,alarm,blue,new T.HemisphereLight(0x9cadbd,0x44424c,.63))

  return (renderer,camera,t,steady)=>{
    const pulse=steady?.6:.5+.5*Math.sin(5.1*t)
    const turn=smooth(t,59.9,62.5)+smooth(t,64.4,67.1)+smooth(t,74.55,77.1)+smooth(t,77.7,79.7)
    button.position.z=-.036*(smooth(t,59.7,59.91)-smooth(t,60.6,60.8))
    inhibited.visible=t<59.88
    manual.visible=!inhibited.visible
    needle.rotation.z=-1.87-.08*turn+.014*Math.sin(t*21)
    wheel.rotation.z=-turn*1.98+.065*Math.sin(t*7)*(t<23?1:.13)
    for(const [i,pin] of locks.entries())pin.position.y=.118*smooth(turn,1.36+i*.254,2+i*.254)
    alarm.intensity=.22+3.1*pulse
    alert.material.color.setScalar(.45+.55*pulse)
    renderer.clear()
    renderer.render(room,camera)
  }
}
