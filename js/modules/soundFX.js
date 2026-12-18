class SoundFXEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  isEnabled() {
    return this.enabled;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureContext();
      this.play("confirm");
    }
    return this.enabled;
  }

  play(type) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    try {
      switch (type) {
        case "start":
          this.glassShatter(ctx, now);
          this.tone(ctx, {
            wave: "triangle",
            freqStart: 440,
            freqEnd: 440,
            duration: 0.08,
            volume: 0.06,
            start: now + 0.02,
          });
          this.tone(ctx, {
            wave: "square",
            freqStart: 880,
            freqEnd: 940,
            duration: 0.16,
            volume: 0.038,
            start: now + 0.09,
          });
          break;

        case "shatter":
          this.glassShatter(ctx, now);
          break;

        case "move":
          this.tone(ctx, {
            wave: "triangle",
            freqStart: 620,
            freqEnd: 880,
            duration: 0.045,
            volume: 0.055,
            start: now,
          });
          break;

        case "confirm":
          this.tone(ctx, {
            wave: "triangle",
            freqStart: 587,
            freqEnd: 620,
            duration: 0.055,
            volume: 0.065,
            start: now,
          });
          this.tone(ctx, {
            wave: "square",
            freqStart: 880,
            freqEnd: 940,
            duration: 0.08,
            volume: 0.035,
            start: now + 0.045,
          });
          break;

        case "cancel":
          this.tone(ctx, {
            wave: "triangle",
            freqStart: 420,
            freqEnd: 210,
            duration: 0.09,
            volume: 0.06,
            start: now,
          });
          break;

        case "equip":
          this.tone(ctx, {
            wave: "square",
            freqStart: 780,
            freqEnd: 780,
            duration: 0.035,
            volume: 0.03,
            start: now,
          });
          this.tone(ctx, {
            wave: "triangle",
            freqStart: 1180,
            freqEnd: 1360,
            duration: 0.065,
            volume: 0.055,
            start: now + 0.038,
          });
          break;

        case "message":
          this.tone(ctx, {
            wave: "sine",
            freqStart: 784,
            freqEnd: 784,
            duration: 0.065,
            volume: 0.06,
            start: now,
          });
          this.tone(ctx, {
            wave: "sine",
            freqStart: 1046,
            freqEnd: 1046,
            duration: 0.11,
            volume: 0.06,
            start: now + 0.075,
          });
          break;

        default:
          break;
      }
    } catch {
      // Silencieux si l'audio est bloqué par le navigateur
    }
  }

  tone(ctx, { wave, freqStart, freqEnd, duration, volume, start }) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freqStart, start);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 20), start + duration);
    }

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.01);
  }

  /* Synthèse d'impact verre brisé + éclats cristallins */
  glassShatter(ctx, start) {
    const duration = 0.22;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i += 1) {
      const env = Math.pow(1 - i / bufferSize, 1.8);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const highpass = ctx.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.setValueAtTime(2400, start);
    highpass.frequency.exponentialRampToValueAtTime(900, start + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.085, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    noise.connect(highpass);
    highpass.connect(gain);
    gain.connect(ctx.destination);

    noise.start(start);
    noise.stop(start + duration + 0.01);

    // 3 petits tintements d'éclats aigus décalés
    const shardFreqs = [3120, 4180, 2650];
    shardFreqs.forEach((freq, idx) => {
      this.tone(ctx, {
        wave: "triangle",
        freqStart: freq,
        freqEnd: freq * 0.78,
        duration: 0.055,
        volume: 0.024,
        start: start + 0.018 + idx * 0.032,
      });
    });
  }
}

export const soundFX = new SoundFXEngine();
