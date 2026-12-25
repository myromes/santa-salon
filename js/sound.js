// Web Audio API Synthesized Sound Effects — zero external assets, instant kid-friendly feedback

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.lastPlayed = new Map();
    this.noiseBuffer = null;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.noiseBuffer = this._createNoiseBuffer(this.ctx);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _createNoiseBuffer(ctx) {
    const length = ctx.sampleRate * 1.5;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  _canPlay(key, minIntervalMs) {
    const now = performance.now();
    const prev = this.lastPlayed.get(key) || 0;
    if (now - prev < minIntervalMs) return false;
    this.lastPlayed.set(key, now);
    return true;
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
  }

  // Crisp metallic scissors snip
  playSnip() {
    if (!this._canPlay('snip', 85)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    // Metallic highpass burst
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3400 + Math.random() * 600, t);
    filter.frequency.exponentialRampToValueAtTime(6200, t + 0.055);
    filter.Q.value = 3.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.18, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);

    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(t);
    src.stop(t + 0.075);

    // Subtle blade click
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1600, t);
    osc.frequency.exponentialRampToValueAtTime(700, t + 0.04);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.07, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
    osc.connect(og).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.05);
  }

  // Electric trimmer buzz
  playTrimBuzz() {
    if (!this._canPlay('trim', 65)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(115 + Math.random() * 14, t);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.085, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);

    osc.connect(filter).connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.095);
  }

  // Foamy razor shave + bubble pop
  playShave() {
    if (!this._canPlay('shave', 75)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, t);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.09, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.085);

    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(t);
    src.stop(t + 0.09);

    // Occasional cute bubble pop
    if (Math.random() < 0.45) {
      const pop = ctx.createOscillator();
      pop.type = 'sine';
      const base = 520 + Math.random() * 380;
      pop.frequency.setValueAtTime(base, t + 0.02);
      pop.frequency.exponentialRampToValueAtTime(base * 1.9, t + 0.065);
      const pg = ctx.createGain();
      pg.gain.setValueAtTime(0.06, t + 0.02);
      pg.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      pop.connect(pg).connect(ctx.destination);
      pop.start(t + 0.02);
      pop.stop(t + 0.075);
    }
  }

  // Color aerosol spray mist
  playSpray() {
    if (!this._canPlay('spray', 65)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 3200;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.055, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.085);

    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(t);
    src.stop(t + 0.09);
  }

  // Magic grow sparkle chime
  playGrowSparkle() {
    if (!this._canPlay('grow', 110)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const notes = [523.25, 659.25, 783.99, 1046.5, 1174.66];
    const freq = notes[Math.floor(Math.random() * notes.length)];
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.12, t + 0.14);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.075, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.19);
  }

  // Blow dryer warm air whoosh
  playDryer() {
    if (!this._canPlay('dryer', 80)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 640 + Math.random() * 140;
    filter.Q.value = 0.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.07, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);

    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(t);
    src.stop(t + 0.12);
  }

  // Cheerful pop for placing accessories or clicking styles
  playPop(pitch = 1) {
    if (!this._canPlay('pop', 50)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340 * pitch, t);
    osc.frequency.exponentialRampToValueAtTime(680 * pitch, t + 0.09);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.14, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);

    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  // Sparkly poof when erasing an accessory
  playErase() {
    if (!this._canPlay('erase', 70)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(740, t);
    osc.frequency.exponentialRampToValueAtTime(240, t + 0.14);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.12, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);

    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.16);
  }

  // Festive ascending sleigh-bell chord (reset, surprise, style change)
  playFestiveChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + i * 0.055);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t + i * 0.055);
      gain.gain.linearRampToValueAtTime(0.08, t + i * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.055 + 0.32);

      osc.connect(gain).connect(ctx.destination);
      osc.start(t + i * 0.055);
      osc.stop(t + i * 0.055 + 0.34);
    });
  }

  // Triumphant party fanfare for Surprise Santa reveal!
  playSurpriseFanfare() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i >= 4 ? 'triangle' : 'sine';
      const start = t + i * 0.048;
      osc.frequency.setValueAtTime(freq, start);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.1, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.42);
      osc.connect(g).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.45);
    });
  }

  // Camera shutter + festive sleigh bells jingle!
  playSelfieShutter() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    // Shutter click
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2400;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(t);
    src.stop(t + 0.07);

    // Sleigh bell sparkle notes
    const bells = [1046.5, 1318.5, 1567.98, 2093.0];
    bells.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      const start = t + 0.09 + i * 0.07;
      osc.frequency.setValueAtTime(freq, start);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.09, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
      osc.connect(g).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }
}
