import {RPM,clamp,mix,orbit,periapsis,steer,command,starboard,clearance,intercept} from './flight.mjs'

// Times are seconds into the supplied mix. Boundaries fall on calls or sound edits.
export const impact=81.62
export const lock=268.2
export const end=422
export const script=[
  [0,'seal','The airlock'],
  [35,'retreat','Pull back'],
  [impact,'rupture','Decompression'],
  [87.63,'recover','Loss of control'],
  [117.34,'scan','Spin analysis'],
  [126.42,'commit','The decision'],
  [142.04,'pursuit','Intercept'],
  [180.2,'arm','Final approach'],
  [195.8,'trim','Starboard trim'],
  [200.24,'line','On axis'],
  [203.16,'spin','Match rotation'],
  [246.34,'capture','Docking collar'],
  [lock,'brake','Hard dock'],
  [297.82,'burn','Orbital burn'],
  [315.84,'escape','Cutoff'],
  [340.48,'gravity','Gargantua'],
  [390.46,'coast','Free fall'],
  [399.6,'ending','The next maneuver']
]
export const chapters=[
  [0,'The airlock','Inspect the seal and escape the blast.'],
  [87.63,'The chase','Recover control and intercept Endurance.'],
  [180.2,'Docking','Trim three degrees and match 68 RPM.'],
  [lock,'Orbital burn','Arrest the spin and fire the main engines.'],
  [340.48,'Gargantua','Shape a path around the black hole.']
]
export const tutorial=[
  ['seal','Point at the hatch','Use W A S D to center the orange target. Hold steady for a scan.'],
  ['retreat','Reverse thrust','Hold ↓ to increase your distance. Release to coast.'],
  ['recover','Level the cockpit','Q rolls left and E rolls right. Allow room to coast.'],
  ['pursuit','Set your speed','Use ↑ to accelerate and ↓ to brake. Aim for the green band.'],
  ['arm','Prepare TARS','Hold Space to arm the docking mechanism.'],
  ['trim','Turn starboard','Hold D to yaw three degrees to the right.'],
  ['spin','Match the spin','Hold E, then release near 68. Tap Q or E to line up the pins.'],
  ['capture','Make contact','Hold Space to extend the collar. Watch the clamps lock.']
]
export const chapterName=s=>script[s.index][2]
export const checkpointPhases=['seal','retreat','recover','commit','pursuit','arm','spin','capture','brake','burn','gravity']
export const finished=s=>s.result==='Course secured'||s.result==='Training complete'
export function mission(){
  return {
    phase:'seal',index:0,time:0,age:0,result:'',lesson:0,
    x:5.4,y:-3.2,focus:0,scanned:false,relay:0,feet:150,speed:-2,
    bank:0,bankSpeed:0,level:false,committed:false,centered:false,
    armed:0,yaw:0,entry:0,stationAngle:0,roll:0,rpm:0,target:0,
    sync:false,matched:false,inReach:false,hold:0,pressure:0,grip:0,locked:false,stable:false,
    burn:0,thrust:0,jet:0,correcting:false,vector:0,orbit:orbit()
  }
}

function enter(s,index){
  s.index=index
  s.phase=script[index][1]
  s.age=0
  s.thrust=s.jet=0
  switch(s.phase){
    case 'retreat':s.x=s.y=0;break
    case 'recover':s.bank=53;s.bankSpeed=6;break
    case 'pursuit':s.speed=0;break
    case 'arm':s.entry=s.feet;s.speed=0;break
    case 'line':s.yaw=3;break
    case 'capture':s.rpm=RPM;break
    case 'brake':s.locked=true;s.feet=0;break
  }
}

function validate(s){
  switch(s.phase){
    case 'rupture':if(s.feet<160)return 'Caught in the blast';break
    case 'recover':if(!s.level)return 'Attitude lost';break
    case 'commit':if(!s.committed)return 'Intercept missed';break
    case 'pursuit':
      if(s.feet>108)return 'Fell behind'
      if(!s.centered)return 'Off axis'
      break
    case 'arm':if(s.armed<1)return 'Collar not armed';break
    case 'trim':if(starboard(s)>.42)return 'Port misaligned';break
    case 'spin':
      if(!s.matched)return 'Spin mismatch'
      if(!s.inReach)return 'Outside collar reach'
      break
    case 'capture':if(s.grip<1)return 'Latch incomplete';break
    case 'brake':if(!s.stable)return 'Unstable rotation';break
    case 'burn':if(s.burn<11.5)return 'Insufficient thrust';break
    case 'gravity':{
      const q=periapsis(s.orbit)
      if(q<1.53||q>2.18)return q<1.53?'Captured by gravity':'Missed the slingshot'
      break
    }
    case 'ending':return 'Course secured'
  }
  return ''
}

export const advice={
  'Caught in the blast':'Hold ↓ to pull away. Get at least 160 ft clear before the hatch fails.',
  'Attitude lost':'Roll with Q and E. Release a little early so the ship can settle near zero.',
  'Intercept missed':'Press Space to commit to the intercept while the channel is open.',
  'Fell behind':'Use ↑ to reach the green speed band. Hold the speed until TARS takes over.',
  'Off axis':'Follow the speed target and center the port with W A S D as you enter the atmosphere.',
  'Hard impact':'You closed too fast. Use ↓ to brake as you approach the green speed band.',
  'Collar not armed':'Hold Space until TARS confirms the docking collar is ready.',
  'Port misaligned':'When the crew calls for starboard trim, hold D until the yaw indicator reaches +3°.',
  'Spin mismatch':'Release E close to 68 RPM, then adjust with Q or E until the two marks overlap.',
  'Outside collar reach':'Once rotation matches, use a short ↑ burn to close the gap. Coast, then use ↓ to slow to a stop at 3 ft.',
  'Collar collision':'After the spin matches, pulse ↑ and release to coast. Brake with ↓ before the collar reaches 3 ft.',
  'Latch incomplete':'Hold Space as soon as the collar is ready. TARS needs ten seconds after contact to seat the latches.',
  'Unstable rotation':'Use Q to slow down. Release at zero and use E if you overshoot.',
  'Insufficient thrust':'Hold ↑ and correct sideways drift with A and D. Keep the thrust marker in the green band.',
  'Captured by gravity':'Use W to raise the predicted path. Release once the marker enters the green band.',
  'Missed the slingshot':'Use S to lower your predicted path toward the green band, then coast.'
}

function navigate(s,dt){
  const t=s.time
  if(s.phase==='seal'||s.phase==='retreat')s.feet=Math.max(28,s.feet+s.speed*dt)
  if(s.phase==='rupture'||s.phase==='recover')s.feet+=.9*dt
  if(s.phase==='pursuit'){
    if(t<153.9&&t+dt>=153.9){s.x=-4.5;s.y=3.1}
    if(s.feet<25)s.result='Hard impact'
  }
  if(s.phase==='arm'||s.phase==='trim'||s.phase==='line'){
    const now=t+dt
    s.feet=now<=194.18?mix(s.entry,20,(now-180.2)/13.98):
      now<=198.34?mix(20,10,(now-194.18)/4.16):mix(10,8,(now-198.34)/4.82)
  }
  if(s.phase==='spin'){
    if(!s.matched)s.feet=mix(8,5.25,s.age/22.84)
    if(s.feet<1.6)s.result='Collar collision'
  }
  if(s.phase==='capture'){
    const pull=clamp((t-264.1)/4.1,0,1)
    s.feet=mix(3,.9,s.pressure)*(1-pull*pull*(3-2*pull)*s.grip)
    if(s.time>258.62&&s.pressure<1)s.result='Latch incomplete'
  }
  const stationRate=t<impact?0:t<133.18?mix(0,67,(t-impact)/29):mix(67,RPM,(t-134.56)/.85)
  s.target=s.locked?s.rpm:stationRate
  s.roll+=s.rpm*6*dt
  s.stationAngle+=s.target*6*dt
}

function tick(s,keys,dt){
  steer(s,keys,dt)
  navigate(s,dt)
  s.time+=dt
  s.age+=dt
}

// Split simulation steps exactly at each edit so the audio never has to jump
// for frame drops, checkpoint saves, or a switch from CASE to manual flight.
export function advance(s,keys,seconds,auto=false,save){
  if(s.lesson)return train(s,keys,seconds,auto)
  const controls=new Set()
  while(seconds>1e-9&&!s.result){
    const limit=script[s.index+1]?.[0]??end
    const dt=Math.min(1/60,seconds,limit-s.time)
    if(auto){controls.clear();controls.add(command(s)[0])}
    const matched=s.matched
    tick(s,auto?controls:keys,dt)
    if(!matched&&s.matched&&s.time<234)save?.(s)
    seconds-=dt
    if(s.time>=limit-1e-8&&!s.result){
      s.time=limit
      s.result=validate(s)
      if(!s.result){
        enter(s,s.index+1)
        if(checkpointPhases.includes(s.phase))save?.(s)
      }
    }
  }
}

export function startAt(time){
  const s=mission()
  advance(s,new Set(),time,true)
  return s
}

function lessonStart(s,lesson){
  const phase=tutorial[lesson-1][0]
  enter(s,script.findIndex(r=>r[1]===phase))
  s.lesson=lesson
  s.time=script[s.index][0]
  if(phase==='retreat')s.feet=80
  if(phase==='pursuit'){s.feet=280;s.speed=0}
  if(phase==='arm'){s.feet=60;s.entry=60}
  if(phase==='trim')s.feet=16
  if(phase==='spin')s.feet=8
}
export function school(){
  const s=mission()
  lessonStart(s,1)
  return s
}
function train(s,keys,seconds,auto){
  while(seconds>1e-9&&!s.result){
    const dt=Math.min(1/60,seconds)
    const key=command(s)[0]
    if(key&&!auto&&!keys.has(key))break
    const input=new Set([key])
    tick(s,input,dt)
    seconds-=dt
    if(s.phase==='pursuit'&&s.speed>=intercept(s)-.4)s.centered=true
    const done=[s.scanned,clearance(s)>=236,s.level,s.centered,s.armed>=1,starboard(s)===0,s.inReach,
      s.time>=lock-1e-8&&s.grip===1]
    if(done[s.lesson-1]){
      if(s.lesson===tutorial.length){
        s.time=lock
        s.feet=0
        s.locked=true
        s.result='Training complete'
      }else lessonStart(s,s.lesson+1)
    }
  }
}
