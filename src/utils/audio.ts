// Web Audio API Sound Synthesizer for Apple-like tactile feedback and ambient noise

class SoundManager {
  private ctx: AudioContext | null = null;
  private ambientSource: { node: AudioNode; stop: () => void } | null = null;
  private isMuted: boolean = false;

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted && this.ambientSource) {
      this.stopAmbient();
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  // Soft tactile tick for UI interactions / drag
  public playTick() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.02);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.025);
    } catch {
      // AudioContext might be blocked until user gesture
    }
  }

  // Smooth ascending chime on timer start
  public playStart() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;
      
      [523.25, 659.25, 783.99].forEach((freq, i) => { // C5, E5, G5
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);

        gain.gain.setValueAtTime(0, now + i * 0.06);
        gain.gain.linearRampToValueAtTime(0.12, now + i * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.3);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.32);
      });
    } catch {}
  }

  // Descending soft tones on pause
  public playPause() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      [659.25, 523.25].forEach((freq, i) => { // E5, C5
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);

        gain.gain.setValueAtTime(0, now + i * 0.06);
        gain.gain.linearRampToValueAtTime(0.1, now + i * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.27);
      });
    } catch {}
  }

  // Completion chime inspired by Apple Watch success chime
  public playCompletion() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + index * 0.1);

        gain.gain.setValueAtTime(0, now + index * 0.1);
        gain.gain.linearRampToValueAtTime(0.18, now + index * 0.1 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.1 + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + index * 0.1);
        osc.stop(now + index * 0.1 + 1.3);
      });
    } catch {}
  }

  // Ambient sound generators: rain, brown noise, waves, deep focus drone
  public startAmbient(type: 'rain' | 'white' | 'brown' | 'waves' | 'drone', volume: number = 0.3) {
    this.stopAmbient();
    if (this.isMuted || type === null) return;

    try {
      const ctx = this.getContext();
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume * 0.25, ctx.currentTime);
      masterGain.connect(ctx.destination);

      if (type === 'rain' || type === 'white' || type === 'brown' || type === 'waves') {
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          if (type === 'brown' || type === 'rain') {
            lastOut = (lastOut + 0.02 * white) / 1.02;
            output[i] = lastOut * 3.5;
          } else if (type === 'waves') {
            lastOut = (lastOut + 0.01 * white) / 1.01;
            output[i] = lastOut * 2.5;
          } else {
            output[i] = white * 0.2;
          }
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = buffer;
        whiteNoise.loop = true;

        if (type === 'rain') {
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1000, ctx.currentTime);
          whiteNoise.connect(filter);
          filter.connect(masterGain);
        } else if (type === 'waves') {
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(400, ctx.currentTime);

          // LFO for wave modulation
          const lfo = ctx.createOscillator();
          lfo.type = 'sine';
          lfo.frequency.setValueAtTime(0.12, ctx.currentTime); // wave cycle ~8s

          const lfoGain = ctx.createGain();
          lfoGain.gain.setValueAtTime(300, ctx.currentTime);

          lfo.connect(lfoGain);
          lfoGain.connect(filter.frequency);

          whiteNoise.connect(filter);
          filter.connect(masterGain);
          lfo.start();
        } else {
          whiteNoise.connect(masterGain);
        }

        whiteNoise.start();

        this.ambientSource = {
          node: masterGain,
          stop: () => {
            try {
              whiteNoise.stop();
              whiteNoise.disconnect();
              masterGain.disconnect();
            } catch {}
          }
        };
      } else if (type === 'drone') {
        // Deep ambient drone
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        osc1.type = 'sine';
        osc2.type = 'triangle';

        osc1.frequency.setValueAtTime(110, ctx.currentTime); // A2
        osc2.frequency.setValueAtTime(164.81, ctx.currentTime); // E3

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(350, ctx.currentTime);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(masterGain);

        osc1.start();
        osc2.start();

        this.ambientSource = {
          node: masterGain,
          stop: () => {
            try {
              osc1.stop();
              osc2.stop();
              osc1.disconnect();
              osc2.disconnect();
              masterGain.disconnect();
            } catch {}
          }
        };
      }
    } catch (e) {
      console.warn('Ambient audio error:', e);
    }
  }

  public stopAmbient() {
    if (this.ambientSource) {
      this.ambientSource.stop();
      this.ambientSource = null;
    }
  }
}

export const soundManager = new SoundManager();
