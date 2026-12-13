// Display and integrate angular speed in RPM. One RPM is six degrees per second.
export const RPM=68
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
export const mix=(a,b,f)=>a+(b-a)*clamp(f,0,1)
export const wrap=(v,period=360)=>v-period*Math.floor(v/period+.5)
export const error=s=>Math.hypot(s.x,s.y)
export const pins=s=>wrap(s.stationAngle-s.roll,60)
export const clearance=s=>s.feet+s.speed*(81.62-s.time)
export const intercept=s=>clamp((s.feet-60)/Math.max(1,180.2-s.time),0,11)
export const starboard=s=>3-s.yaw
const closingRate=s=>clamp((s.feet-3)*.50,-.38,.38)
const canHold=s=>Math.abs(s.feet-3)<.24&&Math.abs(s.speed)<.16
const trim=(v,dir,dt)=>clamp(v+dt*dir*(Math.abs(v)<1.4?1.12:2.7),-9,9)

// The approach computer integrates a two-body flyby in normalized game units.
// Angular momentum and energy give a predicted closest approach before the burn ends.
const mu=.019
export function orbit(){
  return {x:-5,y:1.6,vx:.085,vy:0}
}
export function periapsis({x,y,vx,vy}){
  const h=x*vy-y*vx
  const energy=(vx*vx+vy*vy)/2-mu/Math.hypot(x,y)
  const e=Math.sqrt(Math.max(0,1+2*energy*h*h/(mu*mu)))
  return h*h/(mu*(1+e))
}
export function coast(o,dt,thrust=0){
  const r=Math.max(.08,Math.hypot(o.x,o.y))
  o.vx+=(-mu*o.x/r**3+thrust*.004*o.y/r)*dt
  o.vy+=(-mu*o.y/r**3-thrust*.004*o.x/r)*dt
  o.x+=o.vx*dt
  o.y+=o.vy*dt
}

export function steer(s,k,dt){
  const axis=(a,b)=>Number(k.has(a))-Number(k.has(b))
  const lateral=axis('KeyD','KeyA'),rise=axis('KeyW','KeyS')
  const roll=axis('KeyE','KeyQ'),power=axis('ArrowUp','ArrowDown')
  s.thrust=0
  s.jet=0
  if(s.phase==='seal'&&!s.scanned){
    s.x=trim(s.x,lateral,dt)
    s.y=trim(s.y,rise,dt)
    s.focus=error(s)<.95?s.focus+dt:Math.max(0,s.focus-dt*2)
    if(s.focus>=1.8){s.scanned=true;s.x=s.y=0}
  }
  if(s.phase==='retreat'){
    s.speed=clamp(s.speed-dt*power*1.65,-2,7)
    s.thrust=power
    if(s.time>=47.58&&s.time<58.9&&k.has('Space'))s.relay=clamp(s.relay+dt/1.6,0,1)
  }
  if(s.phase==='recover'&&!s.level){
    const torque=Math.abs(s.bank)<14?7:18
    s.bankSpeed+=dt*(roll*torque-s.bankSpeed*1.36)
    s.bank+=s.bankSpeed*dt
    s.jet=roll
    if(Math.abs(s.bank)<3.5&&Math.abs(s.bankSpeed)<5){
      s.level=true
      s.bank=s.bankSpeed=0
    }
  }
  if(s.phase==='commit'&&k.has('Space'))s.committed=true
  if(s.phase==='pursuit'){
    s.speed=clamp(s.speed+power*dt*(Math.abs(intercept(s)-s.speed)<1?.8:1.65),0,12)
    s.feet-=s.speed*dt
    s.thrust=power
    if(s.time>153.9&&!s.centered){
      s.x=trim(s.x,lateral,dt)+dt*.16*Math.cos(s.time)
      s.y=trim(s.y,rise,dt)+dt*.12*Math.sin(s.time)
      if(error(s)<.85){s.centered=true;s.x=s.y=0}
    }
  }
  if(s.phase==='arm'&&(s.lesson||s.time>=182.8)&&k.has('Space'))s.armed=clamp(s.armed+dt/1.7,0,1)
  if(s.phase==='trim'){
    s.yaw=clamp(s.yaw+lateral*dt*1.65,-3,3)
    s.jet=lateral
  }
  if(s.phase==='spin'&&!s.matched){
    s.jet=roll
    if(!s.sync){
      s.rpm=clamp(s.rpm+roll*dt*(Math.abs(s.rpm-RPM)<3?2:4.8),0,74)
      if(!roll&&Math.abs(s.rpm-RPM)<1.5){
        s.sync=true
        s.rpm=RPM
      }
    }else if(!s.lesson&&s.time<226){
      s.rpm=RPM-.32
    }else{
      // Vernier jets index the nearest of the six physical clamp positions.
      s.rpm=RPM+roll*(Math.abs(pins(s))<6?.65:1.35)
      s.hold=!roll&&Math.abs(pins(s))<3?s.hold+dt:0
      if(s.hold>.7){
        s.matched=true
        s.roll+=pins(s)
        s.rpm=RPM
      }
    }
  }
  if(s.phase==='spin'&&s.matched&&!s.inReach){
    s.thrust=power
    const easing=Math.abs(s.speed)>.29&&s.speed*power>0||Math.abs(s.speed)<.16&&Math.abs(s.feet-3)<.66
    s.speed=clamp(s.speed+power*dt*(easing?.097:.22),-.76,.76)
    s.feet-=s.speed*dt
    if(canHold(s)&&!power){
      s.inReach=true
      s.speed=0
      s.feet=3
    }
  }
  if(s.phase==='capture'){
    if(s.pressure===1)s.grip=clamp(s.grip+dt/9.6,0,1)
    if(k.has('Space'))s.pressure=clamp(s.pressure+dt/8,0,1)
  }
  if(s.phase==='brake'&&!s.stable){
    s.jet=roll
    s.rpm=clamp(s.rpm+roll*dt*(Math.abs(s.rpm)<3?2:4.85),-10,74)
    if(!roll&&Math.abs(s.rpm)<1.6){
      s.rpm=0
      s.stable=true
    }
  }
  if(s.phase==='burn'){
    s.thrust=k.has('ArrowUp')?1:0
    const trimRate=Math.abs(s.vector)<.85?1.12:2.5
    s.vector=clamp(s.vector+dt*(trimRate*lateral+s.thrust*(.6*Math.cos(s.burn*.54)+.16)),-4,4)
    if(Math.abs(s.vector)<1.45)s.burn+=dt*s.thrust
    if(Math.abs(s.vector)>1.05)s.correcting=true
    if(Math.abs(s.vector)<.25)s.correcting=false
  }
  if(s.phase==='gravity'||s.phase==='coast'){
    s.jet=s.phase==='gravity'&&s.time>=354.32?rise:0
    coast(s.orbit,dt,s.jet)
  }
}

// A single flight director drives the instruments, pilot prompts and CASE.
export function command(s){
  const t=s.time
  const center=()=>Math.abs(s.x)>.55?(s.x>0?['KeyA','Slide left']:['KeyD','Slide right']):
    Math.abs(s.y)>.55?(s.y>0?['KeyS','Slide down']:['KeyW','Slide up']):['','Hold steady']
  switch(s.phase){
    case 'seal':
      if(s.scanned)return ['','Scan complete']
      return [...center(),'Center the hatch to scan the seal']
    case 'retreat':
      if(!s.lesson&&t<43.18)return ['','Airlock unstable']
      if(clearance(s)<236&&t<80)return ['ArrowDown','Pull back','Build clearance with retro thrust']
      if(s.relay<1&&t>=47.58&&t<58.9)return ['Space','Relay the warning','Route Brand through the emergency PA']
      return ['','Drifting clear']
    case 'recover':
      if(s.level)return ['','Horizon locked']
      if(Math.abs(s.bank+s.bankSpeed/1.36)<2.1)return ['','Release to level out']
      return [s.bank+s.bankSpeed/1.36>0?'KeyQ':'KeyE','Level the ship','Bring the horizon to zero']
    case 'commit':return s.committed?['','Intercept plotted']:['Space','Commit to docking','Plot a course to the central port']
    case 'pursuit': {
      const diff=intercept(s)-s.speed
      if(t>=153.9&&!s.centered&&Math.abs(diff)<1.6)return [...center(),'Center the port before entry']
      if(Math.abs(diff)<(s.thrust?.14:.48)||(t>173&&s.feet-s.speed*(180.2-t)>43&&s.feet-s.speed*(180.2-t)<85))return ['','Coast on intercept']
      return [diff>0?'ArrowUp':'ArrowDown',diff>0?'Close on Endurance':'Fire retros','Move the orange marker into the green band']
    }
    case 'arm':
      if(!s.lesson&&t<182.8)return ['','Final approach']
      return s.armed>=1?['','TARS ready']:['Space','Arm the collar','Hold to give TARS docking control']
    case 'trim':return starboard(s)>0?['KeyD','Turn starboard','Yaw three degrees right to line up the port']:['','Lined up']
    case 'spin':
      if(s.inReach)return ['','Within collar reach']
      if(s.matched){
        if(canHold(s))return ['','Release thrust']
        const diff=closingRate(s)-s.speed
        if(Math.abs(diff)<(s.thrust?.025:.075))return ['','Coast toward the collar','Wait for the braking cue']
        return [diff>0?'ArrowUp':'ArrowDown',s.speed*diff<0?'Brake gently':diff>0?'Close the gap':'Back away','Stop inside the green band at 3 ft']
      }
      if(!s.sync){
        if(Math.abs(RPM-s.rpm)<.95)return ['','Release to hold 68 RPM']
        return [s.rpm<RPM?'KeyE':'KeyQ',s.rpm<RPM?'Match the spin':'Reduce spin','Release at 68 RPM']
      }
      if(!s.lesson&&s.time<226)return ['','TARS indexing the pins']
      if(Math.abs(pins(s))<2.1)return ['','Hold position']
      return [pins(s)>0?'KeyE':'KeyQ','Align the pins','Release when the markers meet']
    case 'capture':return s.pressure<1?['Space','Make contact','Hold to extend the collar']:['',s.grip<1?'TARS closing clamps':'Drawing ships together']
    case 'brake':return s.stable||Math.abs(s.rpm)<1?['','Let the ship settle']:[s.rpm>0?'KeyQ':'KeyE','Stop the rotation','Release near zero RPM']
    case 'burn':
      if(s.correcting)return [s.vector>0?'KeyA':'KeyD','Correct drift','Steer into the center band']
      return ['ArrowUp','Main engines on','Hold thrust to climb clear']
    case 'gravity':{
      if(t<354.32)return ['','CASE has the stick']
      const q=periapsis(s.orbit)
      if(q>1.72&&q<2.12)return ['','Coast past Gargantua']
      return [q<=1.72?'KeyW':'KeyS',q<=1.72?'Lift the trajectory':'Tighten the turn','Put closest approach inside the band']
    }
    default:return ['','']
  }
}
