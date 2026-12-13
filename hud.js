import raw from './Interstellar_Docking_Scene_Matthew_McConaughey,_Matt_Damon,_A.mp3 (1).txt'
import {parseTranscript,subtitle} from './transcript.mjs'
import {chapterName,tutorial,impact,lock} from './mission.mjs'
import {command,clamp,clearance,intercept,periapsis,pins,coast} from './flight.mjs'

const $=selector=>document.querySelector(selector)
const lines=parseTranscript(raw)
export const controls=[...document.querySelectorAll('[data-key]')]
export const timecode=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':')
const pct=x=>(100*clamp(x,0,1)).toFixed(2)+'%'
const round=n=>Math.abs(n)<.05?'0.0':n.toFixed(1)
const labels={KeyA:'A',KeyD:'D',KeyW:'W',KeyS:'S',KeyQ:'Q',KeyE:'E',ArrowUp:'↑',ArrowDown:'↓',Space:'Space'}
const adjust='KeyA KeyD KeyW KeyS',rotate='KeyQ KeyE',throttle='ArrowUp ArrowDown'
const rightThumb={[adjust]:'KeyW',[rotate]:'KeyE',[throttle]:'ArrowDown','KeyA KeyD':'KeyD',
  'KeyW KeyS':'KeyS',[adjust+' '+throttle]:'ArrowUp','KeyA KeyD ArrowUp':'ArrowUp'}
function panelData(s,cabin){
  const t=s.time,range=Math.round(s.feet)+' ft',rpm=round(s.rpm)+' RPM'
  switch(s.phase){
    case 'seal':
      if(s.scanned)return ['','Airlock','Unsafe seal']
      return [adjust,'Seal scan',Math.floor(100*s.focus/1.8)+'%',s.focus/1.8]
    case 'retreat':
      if(!s.lesson&&t<43.18)return ['','Range',range]
      if(t>=47.58&&t<58.9&&clearance(s)>=236)return [s.relay<1?'Space':'','Emergency PA',s.relay<1?'Sending':'Sent',s.relay]
      return [throttle,'Range',range,clearance(s)/320,.5,1]
    case 'rupture':return cabin?['','Airlock','Signal lost']:[]
    case 'recover':
      if(s.level)return ['','Attitude','Stable']
      return [rotate,'Bank',round(s.bank)+'°',.5+s.bank/140,.465,.535]
    case 'scan':return ['','Rotation','Analyzing',(t-117.34)/9.08]
    case 'commit':return [s.committed?'':'Space','Endurance',t<133.18?'Tracking':Math.round(s.target)+' RPM']
    case 'pursuit':{
      const band=intercept(s)
      if(!s.centered&&t>=153.9)return [adjust+' '+throttle,'Port offset',round(Math.hypot(s.x,s.y))+'°']
      return [throttle,'Closing speed',round(s.speed)+' ft/s',s.speed/12,(band-.5)/12,(band+.5)/12]
    }
    case 'arm':return [s.armed<1&&(s.lesson||t>=182.8)?'Space':'','Range',range,s.armed]
    case 'trim':return ['KeyA KeyD',range+'   /   Yaw',(s.yaw>0?'+':'')+round(s.yaw)+'°',.5+s.yaw/6,.93,1]
    case 'line':return ['','Yaw','+3° starboard']
    case 'spin':
      if(s.inReach)return ['','Synchronized','68 RPM']
      if(s.matched)return [throttle,'Range',round(s.feet)+' ft',1-s.feet/6,.46,.54]
      if(s.sync&&(s.lesson||s.time>=226))return [rotate,'Phase error',round(pins(s))+'°',.5+pins(s)/60,.45,.55]
      return [s.sync?'':rotate,'Spin',rpm,s.rpm/74,66.5/74,69.5/74]
    case 'capture':return s.pressure<1?['Space','Collar extension',Math.floor(s.pressure*100)+'%',s.pressure]:
      ['','Latches',Math.floor(s.grip*6)+' / 6',s.grip]
    case 'brake':return [s.stable?'':rotate,t<270.6?'Hard dock':'Rotation',rpm,(s.rpm+10)/82,8.4/82,11.6/82]
    case 'burn':return ['KeyA KeyD ArrowUp','Escape burn',Math.min(100,Math.floor(s.burn*100/11.5))+'%',.5+s.vector/8,.32,.68]
    case 'escape':return cabin?['','Main engines','Cutoff']:[]
    case 'coast':return cabin?['','Guidance','Free fall']:[]
    case 'ending':return cabin?['','Trajectory','On course']:[]
    case 'gravity':{
      const q=periapsis(s.orbit)
      return [t>=354.32?'KeyW KeyS':'','Flight path',q<1.53?'Too low':q>2.18?'Too high':'In corridor',q/3,1.53/3,2.18/3]
    }
    default:return []
  }
}

function plot(s,shot){
  const here=s.orbit,o={...here}
  const pos=o=>(o.x*27).toFixed(1)+' '+(-o.y*27).toFixed(1)
  let future='M'+pos(o)
  for(let i=0;i<180;i++){
    coast(o,.32)
    future+='L'+pos(o)
  }
  $('#future').setAttribute('d',future)
  $('#craft').setAttribute('cx',here.x*27)
  $('#craft').setAttribute('cy',-here.y*27)
  const map=$('#trajectory')
  map.style.left=pct(.5+shot.offsetX/(innerWidth/innerHeight))
  map.style.top=pct(.5-shot.offsetY)
  map.style.width=Math.min(innerHeight*1.35,innerWidth*1.35)+'px'
}

function text(el,value){
  if(el.textContent!==value)el.textContent=value
}
export function instruments(s,shot,options,keys){
  const t=s.time,lesson=tutorial[s.lesson-1],pilot=options.pilot==='CASE'
  const [key,title,tip]=command(s)
  const root=$('#flight'),cabin=shot.pov
  const [active,label,number,value,low,high]=panelData(s,cabin)
  document.body.classList.toggle('cabin',cabin)
  root.classList.toggle('watching',pilot)
  root.dataset.ok=String(!key)
  root.classList.toggle('warning',s.phase==='seal'&&s.scanned)
  text($('#stamp span'),lesson?'Training '+s.lesson+' / '+tutorial.length:chapterName(s))
  text($('#stamp time'),lesson?'':timecode(t))
  const line=options.cc&&!lesson?subtitle(lines,t):''
  $('#subtitle').hidden=!line
  text($('#subtitle'),line)
  const numbers=(t>=133.18&&t<137)||(t>=193.4&&t<200.24)||(t>=lock&&t<270.6)
  const cutaway=shot.insert||(!cabin&&!numbers&&(pilot||!key&&!lesson&&(s.scanned&&t<35||t>=59.32&&t<impact||s.level&&t<117.34)))
  $('#panel').hidden=!label||cutaway
  if(label){
    const showPrompt=!!key&&!pilot
    const guide=lesson&&!(s.phase==='spin'&&s.matched)
    const action=guide?lesson[1]:title
    text($('#message'),showPrompt?action+'   ·   '+labels[key]:action)
    text($('#readout span'),label)
    text($('#readout strong'),number)
    text($('#tip'),pilot?'':guide?lesson[2]:tip||'')
    const meter=$('#meter')
    meter.hidden=value===undefined
    if(!meter.hidden){
      meter.style.setProperty('--value',pct(value))
      meter.classList.toggle('band',low!==undefined)
      if(low!==undefined){
        meter.style.setProperty('--target',pct(low))
        meter.style.setProperty('--band',pct(clamp(high,0,1)-clamp(low,0,1)))
      }
    }
    $('#keys').hidden=!active||pilot
    for(const button of controls){
      const code=button.dataset.key
      button.hidden=!active.includes(code)
      button.classList.toggle('right-thumb',code===rightThumb[active])
      button.classList.toggle('suggested',code===key)
      button.classList.toggle('pressed',keys.has(code))
    }
  }
  const aiming=(s.phase==='seal'&&!s.scanned)||(s.phase==='pursuit'&&!s.centered&&t>=153.9)||s.phase==='trim'
  $('#aim').hidden=!aiming||pilot||cutaway
  if(!$('#aim').hidden){
    const bracket=$('#bracket')
    bracket.style.left=pct(shot.tx)
    bracket.style.top=pct(shot.ty)
  }
  $('#horizon').hidden=pilot||s.phase!=='recover'||s.level
  if(!$('#horizon').hidden)$('#horizon').style.setProperty('--angle',-s.bank+'deg')
  $('#phase').hidden=pilot||!(s.phase==='spin'&&s.sync&&!s.matched&&(s.lesson||t>=226))
  if(!$('#phase').hidden)$('#phase').style.setProperty('--angle',pins(s)+'deg')
  const showPath=!pilot&&s.phase==='gravity'&&t>=354.32&&(t<371||!!key)
  $('#trajectory').toggleAttribute('hidden',!showPath)
  if(showPath)plot(s,shot)
  const stress=options.steady?0:Math.max(0,1-Math.abs(t-223)/5)*.84+Math.max(0,1-Math.abs(t-lock)/.4)*.43
  $('#glass').style.setProperty('--stress',stress)
  $('#last').hidden=t<415.6
  if(t>=415.6)$('#last').style.setProperty('--fade',clamp((t-415.6)/1.5,0,1))
}
