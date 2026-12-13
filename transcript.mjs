function seconds(value){
  const [hours,minutes,sec,ms]=value.split(/[:,]/).map(Number)
  return hours*3600+minutes*60+sec+ms/1000
}

// Correct transcription dropouts against the recording without changing its source file.
const edits=new Map([
  [.3,[.3,1.88,'[suspenseful music] Dr. Mann, do not.']],
  [1.92,[1.92,4,'I repeat, do not open the hatch.']],
  [4.78,[4.06,5.87,'I repeat, do not open the hatch.']],
  [6.5,[5.88,8.46,'If you open the hatch, the airlock will depressurize.']],
  [43.18,[43.18,44.2,'Okay, pull back, pull back.']],
  [44.44,[44.2,45.84,'Retro thrusters, everything you’ve got, CASE.']],
  [52.76,[52.76,55.55,'Dr. Mann… [radio breaks up] …open the inner hatch.']],
  [58.76,[55.55,57.96,'I repeat, do not open the inner hatch.']],
  [58.96,[57.96,59.22,'I repeat, do not—']],
  [73.9,[73.9,76.52,'This is not about my life']],
  [76.54,[76.54,77.45,'or Cooper’s life.']],
  [78.56,[77.45,79.18,'This is about all mankind.']],
  [305.04,[305.04,306.2,'Pushing out of orbit!']],
  [332.44,[332.44,333.52,'It’ll have to be good.']]
])
export function parseTranscript(raw){
  const lines=[]
  for(const block of raw.trim().split(/\r?\n\s*\r?\n/)){
    const [head,...body]=block.trim().split(/\r?\n/)
    const [from,,to]=head.split(' ')
    const time=seconds(from)
    const [begin,end,text]=edits.get(time)??[time,seconds(to),body.join(' ').trim()]
    if(!text||!(end>begin))throw Error('Invalid timed cue '+head)
    // Keep sound descriptions brief during long alarms and heavy breathing.
    lines.push({begin,end:/^\[.*\]$/.test(text)?Math.min(end,begin+2.6):end,text})
  }
  // Keep the end of a sentence on screen with its preceding words.
  for(let i=0;i<lines.length;i++){
    const line=lines[i],next=lines[i+1]
    if(next&&next.begin-line.end<.1&&/^[a-z]/.test(next.text)&&next.text.length<22){
      line.text+=' '+next.text
      next.text=line.text
      line.end=next.begin
    }
    line.end=Math.min(next?.begin??Infinity,Math.max(line.begin+.9,line.end))
  }
  return lines
}
export function subtitle(lines,t){
  return lines.find(line=>t>=line.begin&&t<line.end)?.text||''
}
