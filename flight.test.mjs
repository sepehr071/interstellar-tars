import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {mission,school,advance,startAt,chapters,script,impact,lock,end,tutorial,advice} from './mission.mjs'
import {RPM,command,pins,periapsis,orbit,coast} from './flight.mjs'
import {parseTranscript,subtitle} from './transcript.mjs'

const idle=new Set()
function run(s,seconds,auto=false,...keys){
  advance(s,new Set(keys),seconds,auto)
  return s
}
const at=t=>startAt(t)
const near=(a,b,tolerance=.001)=>assert.ok(Math.abs(a-b)<tolerance,a+' expected near '+b)
const transcript=readFileSync(readdirSync('.').find(f=>f.endsWith('.mp3 (1).txt')),'utf8')
const lines=parseTranscript(transcript)
assert.equal(lines.length,89)
assert.ok(lines.every((l,i)=>l.begin<l.end&&(!i||lines[i-1].end<=l.begin)))
assert.match(subtitle(lines,56),/do not open the inner hatch/)
assert.match(subtitle(lines,67.75),/completing the mission/)
assert.match(subtitle(lines,133.7),/67, 68 RPM/)
assert.match(subtitle(lines,195.9),/three degrees starboard/)
assert.equal(subtitle(lines,84),'')
assert.match(subtitle(lines,268.35),/locked/)
assert.equal(subtitle(lines,416),'')
assert.equal(command(at(42))[0],'')
assert.equal(command(at(43.2))[0],'ArrowDown')
assert.equal(at(45.92).thrust,-1)
assert.equal(at(55).relay,1)
assert.equal(at(impact).phase,'rupture')
assert.equal(at(133.5).target,67)
assert.equal(at(136).target,RPM)
near(at(194.18).feet,20)
near(at(198.34).feet,10)
near(at(198.34).yaw,3)
near(at(200.24).yaw,3)
assert.equal(at(231).thrust,1)
assert.ok(at(237).speed<at(236).speed)
assert.equal(run(at(236),.1,false,'ArrowDown').thrust,-1)
let softDock
advance(at(203.16),idle,35,true,s=>{if(s.matched)softDock=structuredClone(s)})
assert.ok(softDock.matched&&!softDock.inReach)
assert.equal(run(softDock,17,true).phase,'capture')
const sync=at(242)
assert.equal(sync.matched,true)
assert.equal(sync.inReach,true)
near(sync.feet,3)
near(sync.rpm,68)
near(pins(sync),0)
const angle=sync.stationAngle
run(sync,1)
near(sync.stationAngle-angle,408)
assert.equal(at(254).grip,0)
const seating=at(259.15)
near(seating.feet,.9)
near(seating.grip,.5,.006)
assert.equal(at(264.1).grip,1)
assert.ok(at(267).feet<.2)
assert.equal(at(lock-.1).locked,false)
assert.equal(at(lock).locked,true)
near(at(lock).feet,0)
assert.equal(at(315.84).thrust,0)
assert.equal(at(end).result,'Course secured')

for(const [time] of chapters){
  const scene=at(time)
  assert.equal(scene.result,'')
  assert.equal(run(scene,end-time,true).result,'Course secured')
}
const student=school()
const seen=new Set()
const before=structuredClone(student)
run(student,4,false,'ArrowUp')
assert.deepEqual(student,before)
for(let i=0;i<1200&&!student.result;i++){
  seen.add(student.lesson)
  run(student,.1,false,command(student)[0])
}
assert.equal(seen.size,tutorial.length)
assert.equal(student.result,'Training complete')
assert.equal(student.locked,true)
assert.equal(student.grip,1)
near(student.time,lock)
near(student.feet,0)

// Simulate keyboard reaction time and jitter. A player should be able to follow the cues.
const delays=[0,.16,.28,.45,.6,.7]
for(const delay of delays){
  const user=mission()
  let key='',change=0,held=''
  const checkpoints=[]
  for(let i=0;i<5000&&!user.result;i++){
    const next=command(user)[0]
    if(next!==key){key=next;change=user.time+delay}
    if(user.time>=change)held=key
    advance(user,new Set([held]),.1+(i%7)*.003,false,s=>checkpoints.push(s.phase))
  }
  assert.equal(user.result,'Course secured','Delay '+delay+' produced '+user.result)
  assert.ok(checkpoints.includes('capture')&&checkpoints.includes('gravity'))
}

const failures=[
  [35,54,'Caught in the blast'],[87.63,31,'Attitude lost'],[126.42,16,'Intercept missed'],
  [142.04,39,'Fell behind'],[142.04,39,'Hard impact','ArrowUp'],[180.2,17,'Collar not armed'],
  [153.91,27,'Off axis'],
  [195.8,5,'Port misaligned'],[203.16,44,'Spin mismatch'],[246.34,23,'Latch incomplete'],
  [231,16,'Outside collar reach'],[231,16,'Collar collision','ArrowUp'],
  [268.2,30,'Unstable rotation'],[297.82,19,'Insufficient thrust'],
  [340.48,51,'Captured by gravity'],[340.48,51,'Missed the slingshot','KeyW']
]
assert.deepEqual(new Set(failures.map(([,,reason])=>reason)),new Set(Object.keys(advice)))
for(const [time,seconds,reason,key] of failures){
  const saved=at(time)
  const failed=run(structuredClone(saved),seconds,false,key)
  assert.equal(failed.result,reason)
  assert.ok(advice[reason])
  const stop=failed.time
  advance(failed,idle,2)
  assert.equal(failed.time,stop)
  assert.equal(run(saved,end-time,true).result,'Course secured')
}
const path=orbit(),closest=periapsis(path)
for(let i=0;i<2000;i++)coast(path,1/60)
near(periapsis(path),closest,.003)
console.log('Verified '+script.length+' scenes, '+tutorial.length+' lessons, '+lines.length+' caption cues, '+delays.length+' pilot reaction times and '+failures.length+' recovery paths.')
