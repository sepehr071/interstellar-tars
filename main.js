import {director} from './director.js'
import {mission,startAt,school,advance,chapters,advice,chapterName,finished,end} from './mission.mjs'
import {instruments,controls,timecode} from './hud.js'
import {command,clamp} from './flight.mjs'

const $=selector=>document.querySelector(selector)
const canvas=$('canvas'),modal=$('dialog'),track=$('#scene')
const keys=new Set(),views=['director','cockpit','exterior']
const settings={view:'director',pilot:'MANUAL',cc:true,steady:matchMedia('(prefers-reduced-motion: reduce)').matches,look:{x:0,y:0}}
const touch=matchMedia('(pointer:coarse)').matches
const draw=director(canvas,touch)
let s=mission(),mode='menu',save,clock=0,shot,attempts=0,begin=0,manualSeconds=0,totalSeconds=0
let muted=false,preview=false,silent=false,playRequest=0
const playing=()=>mode==='flight'||(mode==='menu'&&preview)

let visibleUntil=0
function showControls(){
  visibleUntil=clock+3.5
  document.body.classList.remove('watch')
}
window.addEventListener('pointermove',showControls)
window.addEventListener('pointerdown',showControls)
function syncButtons(){
  const assisted=settings.pilot==='CASE'
  showControls()
  $('#pilot').ariaPressed=$('#assist').ariaPressed=String(assisted)
  $('#pilot').title=assisted?'Take control (H)':'Hand control to CASE (H)'
  $('#cc').ariaPressed=$('#captions').ariaPressed=String(settings.cc)
  $('#comfort').ariaPressed=String(settings.steady)
  $('#view span').textContent=settings.view
  $('#view').ariaLabel=settings.view+' camera. Cycle camera (C)'
  const audible=playing()&&!muted&&!silent
  $('#audio').classList.toggle('audible',audible)
  $('#audio').ariaLabel=audible?'Mute audio':'Play audio'
}

function play(position){
  const token=++playRequest
  if(position!==undefined)track.currentTime=position
  track.muted=muted
  track.volume=s.lesson?.46:1
  silent=false
  track.play().catch(error=>{
    if(token!==playRequest||error.name==='AbortError')return
    console.warn('Using the flight clock because the scene audio could not start.',error)
    silent=true
    syncButtons()
  })
  syncButtons()
}
function stop(){
  playRequest++
  track.pause()
  preview=false
  syncButtons()
}
function sound(){
  if(mode==='menu'){
    if(preview)stop()
    else{muted=false;preview=true;play(125)}
  }else if(silent)play(s.lesson?204.3:s.time)
  else{
    muted=!muted
    track.muted=muted
    syncButtons()
  }
}
const held=new Map()
let drag=null
function resetInput(){
  keys.clear()
  held.clear()
  drag=null
}
function switchPilot(){
  resetInput()
  settings.pilot=settings.pilot==='CASE'?'MANUAL':'CASE'
  syncButtons()
}
function camera(){
  settings.view=views[(views.indexOf(settings.view)+1)%views.length]
  settings.look.x=settings.look.y=0
  syncButtons()
}
function caption(){
  settings.cc=!settings.cc
  syncButtons()
}
function fullscreen(){
  if(document.fullscreenElement)document.exitFullscreen()
  else document.documentElement.requestFullscreen().catch(()=>{$('#full').hidden=true})
}

function screen(next){
  mode=next
  resetInput()
  if(modal.open)modal.close()
  const menu=next==='menu'
  document.body.classList.toggle('flying',!menu)
  $('#menu').hidden=$('footer').hidden=!menu
  $('#flight').hidden=next!=='flight'
  $('header').hidden=next==='result'||next==='pause'
  syncButtons()
}
function home(){
  s=mission()
  settings.pilot='MANUAL'
  stop()
  screen('menu')
}
function launch(){
  settings.look.x=settings.look.y=0
  screen('flight')
  play(s.lesson?204.3:s.time)
}
function start(at=0,training=false){
  stop()
  s=training?school():startAt(at)
  if(training)settings.pilot='MANUAL'
  begin=at
  attempts=manualSeconds=totalSeconds=0
  save=structuredClone(s)
  launch()
}
function retry(){
  attempts++
  s=structuredClone(save)
  launch()
}

function dialog(title,body,label,action,kicker='',options=false){
  $('#kicker').textContent=kicker
  $('h2').textContent=title
  $('article').textContent=body
  $('#choices').replaceChildren()
  $('#options').hidden=!options
  $('#back').hidden=mode==='menu'
  $('#ok').textContent=label
  $('#ok').onclick=action
  modal.showModal()
  modal.scrollTop=0
}
function chapterMenu(){
  dialog('Scene select','','Back',()=>modal.close(),'Endurance • '+timecode(end))
  for(const [time,title,body] of chapters){
    const button=document.createElement('button')
    const stamp=document.createElement('time'),text=document.createElement('span'),heading=document.createElement('strong')
    stamp.textContent=timecode(time)
    heading.textContent=title
    text.append(heading,body)
    button.append(stamp,text)
    button.onclick=()=>start(time)
    $('#choices').append(button)
  }
}
const manual='Hold the highlighted key or touch control. Release it when the cue changes. Drag the view to look around.\n\nW A S D   Translate and steer\nQ E   Roll left or right\n↑ ↓   Fire main or retro thrusters\nSpace   Operate the radio and collar\n\nC   Director, cockpit or exterior\nH   Hand control to CASE or take it back\nT   Captions     M   Sound     Esc   Pause\n\nSteady view stabilizes the image during fast rotation. The flight computer still uses the full spin rate.'
function pause(){
  if(mode!=='flight')return
  stop()
  screen('pause')
  const note=command(s).slice(1).filter(Boolean).join('\n')
  dialog('Paused',(note?note+'\n\n':'')+'Hold the highlighted controls or let CASE fly. Change cameras with C. Steady view reduces shake and rotation.', 'Resume',()=>{
    screen('flight')
    play()
  },chapterName(s)+'   /   '+timecode(s.time),true)
}
function debrief(){
  stop()
  screen('result')
  if(s.lesson){
    dialog('Training complete','Collar locked at 68 RPM. You can fly the whole rescue or use Scene select to return to docking.','Play mission',()=>start(),'Flight school')
  }else if(finished(s)){
    const flown=Math.round(100*manualSeconds/totalSeconds)
    const record='Endurance is clear of the atmosphere. The crew is on course around Gargantua.\n\n'+
      (begin===0?'Airlock scan   '+(s.scanned?'Complete':'Skipped')+'\nEmergency PA   '+(s.relay===1?'Sent':'Missed')+'\n':'')+
      (begin<=180.2?'Docking lock   68 RPM\n':'')+
      (begin<=297.82?'Main burn   '+s.burn.toFixed(1)+' s\n':'')+
      'Manual control   '+flown+'%\nCheckpoint retries   '+attempts
    dialog('Course secured',record,begin?'Replay scene':'Fly again',()=>start(begin),begin?'Scene complete':'Mission complete')
  }else{
    dialog(s.result,advice[s.result]+'\n\nResume at '+timecode(save.time)+' or let CASE fly this section.','Retry checkpoint',retry,chapterName(s),true)
  }
}

function update(dt){
  if(mode!=='flight')return
  const auto=settings.pilot==='CASE'
  const previous=s.time
  advance(s,keys,dt,auto,point=>{
    resetInput()
    save=structuredClone(point)
  })
  if(!s.lesson){
    totalSeconds+=s.time-previous
    if(!auto)manualSeconds+=s.time-previous
  }
  if(s.result)debrief()
}

canvas.onpointerdown=e=>{
  if(mode!=='flight'||drag)return
  canvas.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY}
}
canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  settings.look.x=clamp((e.clientX-drag.x)/innerWidth,-.48,.48)
  settings.look.y=clamp((e.clientY-drag.y)/innerHeight,-.36,.36)
}
canvas.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null}
function press(code,id){
  if(mode!=='flight')return
  if(settings.pilot==='CASE')switchPilot()
  held.set(id,code)
  keys.add(code)
}
function release(id){
  const code=held.get(id)
  if(!held.delete(id))return
  for(const other of held.values())if(other===code)return
  keys.delete(code)
}
for(const button of controls){
  const code=button.dataset.key
  button.onpointerdown=e=>{button.setPointerCapture(e.pointerId);press(code,e.pointerId)}
  button.onpointerup=button.onpointercancel=button.onlostpointercapture=e=>release(e.pointerId)
  button.oncontextmenu=e=>e.preventDefault()
}
$('#start').onclick=()=>start()
$('#watch').onclick=()=>{
  settings.view='director'
  settings.pilot='CASE'
  start()
}
$('#tutorial').onclick=()=>start(0,true)
$('#back').onclick=home
$('#help').onclick=()=>dialog('Flight manual',manual,'Close',()=>modal.close(),'Pilot controls',true)
$('#select').onclick=chapterMenu
$('#audio').onclick=sound
$('#view').onclick=camera
$('#cc').onclick=$('#captions').onclick=caption
$('#pilot').onclick=$('#assist').onclick=switchPilot
$('#comfort').onclick=()=>{settings.steady=!settings.steady;syncButtons()}
$('#full').onclick=fullscreen
$('#full').hidden=!document.fullscreenEnabled
$('#pause').onclick=pause
modal.oncancel=e=>{
  e.preventDefault()
  if(mode==='result')home()
  else $('#ok').click()
}
window.onblur=pause
document.onvisibilitychange=()=>{if(document.hidden)pause()}
const codes=new Set(controls.map(b=>b.dataset.key))
window.onkeydown=e=>{
  if(modal.open||e.altKey||e.ctrlKey||e.metaKey)return
  if(mode==='flight'&&codes.has(e.code)){
    e.preventDefault()
    if(!e.repeat)press(e.code,e.code)
    return
  }
  if(e.repeat)return
  if(e.code==='Escape'&&mode==='flight'){
    e.preventDefault()
    pause()
    return
  }
  if(e.code==='KeyF'&&document.fullscreenEnabled)fullscreen()
  if(e.code==='KeyM')sound()
  if(mode==='flight'){
    if(e.code==='KeyC'||e.code==='KeyV')camera()
    if(e.code==='KeyH')switchPilot()
    if(e.code==='KeyT')caption()
  }else if(e.code==='Enter'&&document.activeElement===document.body)start()
}
window.onkeyup=e=>release(e.code)

function render(){
  const menu=mode==='menu'
  shot=draw(s,{...settings,menu,clock})
  if(mode==='flight'){
    document.body.classList.toggle('watch',settings.pilot==='CASE'&&clock>visibleUntil)
    instruments(s,shot,settings,keys)
  }
}
window.render_game_to_text=()=>JSON.stringify({
  mode,...s,view:settings.view,camera:shot?.shot,pilot:settings.pilot,steady:settings.steady,
  audio:!track.paused&&!muted,cc:settings.cc,retries:attempts,checkpoint:save?.time,
  cue:command(s),axes:'x right, y up, clockwise roll in degrees, range in feet and angular speeds in RPM'
})
window.advanceTime=ms=>{
  if(!Number.isFinite(ms)||ms<0)return
  update(ms/1000)
  if(mode==='flight'&&!s.lesson&&!silent)track.currentTime=s.time
  render()
}
let previous=performance.now()
function animate(now){
  const dt=Math.max(0,Math.min(.2,(now-previous)/1000))
  previous=now
  clock+=dt
  if(!drag){
    settings.look.x*=Math.exp(-dt*9)
    settings.look.y*=Math.exp(-dt*9)
  }
  if(preview&&track.currentTime>203)track.currentTime=125
  if(mode==='flight'){
    // The recording is the clock even when muted. Training waits for inputs.
    if(s.lesson){
      if(track.currentTime>=245.9)track.currentTime=204.3
      update(dt)
    }else if(silent)update(dt)
    else if(!track.seeking)update(Math.max(0,track.currentTime-s.time))
  }
  if(mode==='flight'||mode==='menu'&&(!touch||now-lastMenu>=32)){
    if(mode==='menu')lastMenu=now
    render()
  }
  requestAnimationFrame(animate)
}
let lastMenu=0
screen('menu')
render()
requestAnimationFrame(animate)
