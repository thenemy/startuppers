/* Quiet procedural night ambience (Web Audio, no files). Off by default; the header button turns it on. */
window.Sound = (() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  const btn = document.getElementById('snd');
  let ctx = null, master = null, wet = null, dry = null, on = false, timers = [];
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  // D minor / F major colours: Dm9, Bbmaj7, Fmaj7, Cadd9 — slow and soft
  const CHORDS = [[50, 57, 60, 64, 65], [46, 53, 57, 60, 62], [41, 53, 57, 60, 64], [48, 55, 60, 62, 67]];
  const PENTA = [74, 76, 77, 79, 81, 84, 86, 88];
  let chordIx = 0;

  function impulse(sec) {
    const len = ctx.sampleRate * sec, b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    return b;
  }
  function build() {
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -24; comp.ratio.value = 3;
    master.connect(comp).connect(ctx.destination);
    const rev = ctx.createConvolver(); rev.buffer = impulse(4.5);
    wet = ctx.createGain(); wet.gain.value = .55; wet.connect(rev).connect(master);
    dry = ctx.createGain(); dry.gain.value = .45; dry.connect(master);
    document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (on) ctx.resume(); });
  }
  function voice(midi, t, dur, gain, type = 'triangle', cutoff = 900) {
    const g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = cutoff; f.Q.value = .4;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + dur * .35); g.gain.linearRampToValueAtTime(0, t + dur);
    [-6, 6].forEach(det => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = hz(midi); o.detune.value = det; o.connect(f); o.start(t); o.stop(t + dur + .1); });
    f.connect(g); g.connect(wet); g.connect(dry);
  }
  function pad() {
    if (!on) return;
    const t = ctx.currentTime + .05, ch = CHORDS[chordIx++ % CHORDS.length], dur = 11;
    ch.forEach((m, i) => voice(m, t + i * .18, dur, i === 0 ? .05 : .03, i === 0 ? 'sine' : 'triangle', 700 + i * 120));
    voice(ch[0] - 12, t, dur, .045, 'sine', 300);
    timers.push(setTimeout(pad, 8500));
  }
  function pluck(midi, gain = .05, len = 1.6) {
    if (!on || !ctx) return;
    const t = ctx.currentTime + .01, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = hz(midi);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g); g.connect(wet); g.connect(dry); o.start(t); o.stop(t + len + .05);
  }
  function sparkle() { if (!on) return; pluck(PENTA[Math.random() * PENTA.length | 0], .018, 2.4); timers.push(setTimeout(sparkle, 3000 + Math.random() * 5000)); }
  function start() {
    if (!AC) return;
    if (!ctx) build();
    on = true; ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(.55, ctx.currentTime, .8);
    pad(); timers.push(setTimeout(sparkle, 2500));
  }
  function stop() {
    on = false; timers.forEach(clearTimeout); timers = [];
    if (ctx) { master.gain.setTargetAtTime(0, ctx.currentTime, .3); setTimeout(() => { if (!on) ctx.suspend(); }, 1500); }
  }
  function set(v) {
    v ? start() : stop();
    if (btn) { btn.classList.toggle('on', v); btn.setAttribute('aria-pressed', v); }
    try { localStorage.setItem('su-sound', v ? 'on' : 'off'); } catch (e) {}
  }
  if (btn) {
    if (!AC) btn.hidden = true;
    btn.addEventListener('click', () => set(!on));
  }
  return {
    get on() { return on; },
    blip(n) { pluck(PENTA[(n + 1) % PENTA.length] - 12, .045, 1.4); },
    chime() { pluck(PENTA[2], .04, 2.2); setTimeout(() => pluck(PENTA[4], .035, 2.6), 140); }
  };
})();
