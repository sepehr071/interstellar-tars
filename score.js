// Seven eighth notes per bar, grouped 3 + 2 + 2. Bass, then the organ voicing.
const chords = [
  [30, 49, 56, 57, 64], [30, 49, 54, 59, 64],
  [38, 45, 54, 61, 64], [37, 45, 52, 59, 64],
  [35, 47, 54, 57, 61], [31, 47, 54, 57, 62],
  [33, 45, 52, 59, 61], [37, 44, 51, 56, 59]
]
const melody = [73, 71, 66, 68, 69, 74, 71, 68]
const beat = 0.36
let ctx, main, organ, strings, timer, sleep
let next = 0, step = 0, drive = 0

function init() {
  ctx = new AudioContext()
  main = ctx.createGain()
  main.gain.value = 0
  main.connect(ctx.destination)
  const hall = ctx.createConvolver()
  const impulse = ctx.createBuffer(2, ctx.sampleRate * 4, ctx.sampleRate)
  for (let channel = 0; channel < 2; channel++) {
    const data = impulse.getChannelData(channel)
    for (let i = 0; i < data.length; i++) {
      data[i] = (2 * Math.random() - 1) * (1 - i / data.length) ** 4
    }
  }
  hall.buffer = impulse
  const wet = ctx.createGain()
  wet.gain.value = 0.55
  hall.connect(wet).connect(main)
  const wave = partials => ctx.createPeriodicWave(new Float32Array(partials.length), partials)
  organ = wave([0, 1, 0.52, 0.17, 0.23, 0.04, 0.08, 0, 0.05])
  strings = wave([0, 1, 0.6, 0.42, 0.29, 0.18, 0.11, 0.09, 0.08, 0.04, 0.02])
  return hall
}

let reverb
function note(pitch, time, level, attack, hold, decay, wave) {
  const osc = ctx.createOscillator()
  if (wave) osc.setPeriodicWave(wave)
  osc.frequency.value = 440 * 2 ** ((pitch - 69) / 12)
  const env = ctx.createGain()
  env.gain.setValueAtTime(0, time)
  env.gain.linearRampToValueAtTime(level, time + attack)
  env.gain.setTargetAtTime(0, time + attack + hold, decay)
  osc.connect(env)
  env.connect(main)
  env.connect(reverb)
  osc.start(time)
  osc.stop(time + attack + hold + 7 * decay)
}

function schedule() {
  next = Math.max(next, ctx.currentTime + 0.02)
  while (next < ctx.currentTime + 0.25) {
    const bar = Math.floor(step / 7) % chords.length
    const pos = step % 7
    const chord = chords[bar]
    const accent = pos === 0 || pos === 3 || pos === 5
    if (pos === 0) {
      note(chord[0], next, 0.18, 0.22, 1.94, 0.29, organ)
      for (const pitch of chord.slice(1)) {
        note(pitch, next, 0.065 + drive * 0.03, 0.48, 1.58, 0.32, organ)
        note(pitch - 12.06, next, 0.038 + drive * 0.04, 1.12, 0.96, 0.25, strings)
      }
    }
    if (pos === 3) note(melody[bar], next, 0.08, 0.01, 0, 0.56)
    note(accent ? 101 : 94, next, 0.021 + drive * 0.035, 0.002, 0, 0.012)
    if (accent) note(chord[0], next, 0.1 + drive * 0.12, 0.008, 0, 0.11)
    if (drive > 0) {
      note(chord[[1, 3, 2, 4, 3, 2, 4][pos]], next, drive * 0.105, 0.03, 0, 0.11, strings)
      note(chord[2] + 12, next + beat / 2, drive ** 2 * 0.058, 0.006, 0, 0.075, organ)
    }
    step++
    next += beat
  }
}

export function sound(enabled, intensity = 0) {
  drive = Math.min(1, Math.max(0, intensity))
  if (enabled === Boolean(timer) || !window.AudioContext) return
  if (enabled) {
    if (!ctx) reverb = init()
    clearTimeout(sleep)
    ctx.resume()
    main.gain.setTargetAtTime(0.65, ctx.currentTime, 0.05)
    schedule()
    timer = setInterval(schedule, 65)
  } else {
    clearInterval(timer)
    timer = null
    main.gain.setTargetAtTime(0, ctx.currentTime, 0.02)
    sleep = setTimeout(() => ctx.suspend(), 160)
  }
}

export function finish(success) {
  if (!timer) return
  const chord = success ? [38, 57, 66, 73, 76] : [30, 57, 51, 42, 33]
  chord.forEach((pitch, i) => note(pitch, ctx.currentTime + 0.14 * i, 0.14, 0.012, 0.14, 0.66, organ))
}
