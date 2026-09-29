/**
 * Procedural Web Audio API soundscape engine.
 * Generates West Coast New Zealand ocean surf acoustics and 432Hz harmonic tone without external asset dependencies.
 */

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true; // start muted by default per web policy
  private isPlayingAmbience: boolean = false;

  private masterGain: GainNode | null = null;
  private oceanGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private frequencyDataArray: Uint8Array | null = null;

  private droneOscillators: OscillatorNode[] = [];
  private noiseNode: AudioBufferSourceNode | null = null;
  private surfFilter: BiquadFilterNode | null = null;
  private surfLfo: OscillatorNode | null = null;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Analyser Node for Real-Time Audio-Reactive 3D Visuals
      this.analyserNode = this.ctx.createAnalyser();
      this.analyserNode.fftSize = 64;
      this.analyserNode.smoothingTimeConstant = 0.8;
      const buffer = new ArrayBuffer(this.analyserNode.frequencyBinCount);
      this.frequencyDataArray = new Uint8Array(buffer);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.28, this.ctx.currentTime);
      
      this.masterGain.connect(this.analyserNode);
      this.analyserNode.connect(this.ctx.destination);

      // Ocean surf gain and lowpass filter
      this.oceanGain = this.ctx.createGain();
      this.oceanGain.gain.setValueAtTime(0.18, this.ctx.currentTime);

      this.surfFilter = this.ctx.createBiquadFilter();
      this.surfFilter.type = 'lowpass';
      this.surfFilter.frequency.setValueAtTime(450, this.ctx.currentTime);
      this.surfFilter.Q.setValueAtTime(2.0, this.ctx.currentTime);

      this.oceanGain.connect(this.surfFilter);
      this.surfFilter.connect(this.masterGain);

      // Drone gain
      this.droneGain = this.ctx.createGain();
      this.droneGain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      this.droneGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getAudioReactivityData(): { level: number; bass: number; mid: number; high: number; raw: Uint8Array } {
    if (this.analyserNode && this.frequencyDataArray && !this.isMuted) {
      this.analyserNode.getByteFrequencyData(this.frequencyDataArray as any);
      let sum = 0;
      let bassSum = 0;
      let midSum = 0;
      let highSum = 0;
      const count = this.frequencyDataArray.length;

      for (let i = 0; i < count; i++) {
        const val = this.frequencyDataArray[i] / 255;
        sum += val;
        if (i < 4) bassSum += val;
        else if (i < 16) midSum += val;
        else highSum += val;
      }

      const avg = sum / Math.max(1, count);
      return {
        level: Math.max(0.05, avg),
        bass: Math.max(0.05, bassSum / 4),
        mid: Math.max(0.05, midSum / 12),
        high: Math.max(0.05, highSum / Math.max(1, count - 16)),
        raw: this.frequencyDataArray,
      };
    }

    // Default procedural breathing rhythm when muted
    const now = Date.now() * 0.002;
    const baseWave = Math.sin(now) * 0.15 + 0.25;
    return {
      level: baseWave,
      bass: baseWave * 1.2,
      mid: baseWave * 0.9,
      high: baseWave * 0.7,
      raw: new Uint8Array(32).fill(Math.floor(baseWave * 255)),
    };
  }

  public startAmbience() {
    this.initContext();
    if (!this.ctx || this.isPlayingAmbience) return;

    try {
      this.stopAmbience();

      // 1. Procedural 432Hz Harmonic drone (Frequencies: 108Hz, 216Hz, 432Hz, 648Hz)
      const droneFreqs = [108, 216, 432, 648];
      this.droneOscillators = droneFreqs.map((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const g = this.ctx!.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx!.currentTime);
        // Micro-detune for acoustic warmth
        osc.detune.setValueAtTime((idx - 1.5) * 3.5, this.ctx!.currentTime);

        const gainVal = idx === 0 ? 0.35 : 0.12 / (idx + 1);
        g.gain.setValueAtTime(gainVal, this.ctx!.currentTime);

        osc.connect(g);
        g.connect(this.droneGain!);
        osc.start();
        return osc;
      });

      // 2. Procedural Pink-Noise Surf (West Coast Tasman Sea Waves)
      const bufferSize = this.ctx.sampleRate * 4;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11;
        b6 = white * 0.115926;
      }

      this.noiseNode = this.ctx.createBufferSource();
      this.noiseNode.buffer = noiseBuffer;
      this.noiseNode.loop = true;
      this.noiseNode.connect(this.oceanGain!);
      this.noiseNode.start();

      // 3. Low Frequency Oscillator modulating the surf filter to create breaking swells
      this.surfLfo = this.ctx.createOscillator();
      this.surfLfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // ~8.3 second ocean swell period
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(320, this.ctx.currentTime);
      this.surfLfo.connect(lfoGain);
      lfoGain.connect(this.surfFilter!.frequency);
      this.surfLfo.start();

      this.isPlayingAmbience = true;
    } catch {
      // Graceful fallback
    }
  }

  public stopAmbience() {
    this.droneOscillators.forEach(osc => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignored
      }
    });
    this.droneOscillators = [];

    if (this.noiseNode) {
      try {
        this.noiseNode.stop();
        this.noiseNode.disconnect();
      } catch {
        // Ignored
      }
      this.noiseNode = null;
    }

    if (this.surfLfo) {
      try {
        this.surfLfo.stop();
        this.surfLfo.disconnect();
      } catch {
        // Ignored
      }
      this.surfLfo = null;
    }

    this.isPlayingAmbience = false;
  }

  public toggleMute(): boolean {
    this.initContext();
    this.isMuted = !this.isMuted;

    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.28, this.ctx.currentTime, 0.1);
    }

    if (!this.isMuted && !this.isPlayingAmbience) {
      this.startAmbience();
    }

    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public playSound(type: 'click' | 'page' | 'seal' | 'chime' | 'success') {
    this.initContext();
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(350, now + 0.05);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.connect(gain);
        gain.connect(this.masterGain!);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (type === 'page') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(540, now + 0.12);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        gain.connect(this.masterGain!);
        osc.start(now);
        osc.stop(now + 0.16);
      } else if (type === 'seal') {
        // Deep resonance for classified seal verification
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.3);
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(400, now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain!);
        osc.start(now);
        osc.stop(now + 0.45);
      } else if (type === 'chime' || type === 'success') {
        // High crystalline harmonic major triad
        [540, 675, 810, 1080].forEach((f, i) => {
          const chimeOsc = this.ctx!.createOscillator();
          const chimeGain = this.ctx!.createGain();
          chimeOsc.type = 'sine';
          chimeOsc.frequency.setValueAtTime(f, now + i * 0.03);

          chimeGain.gain.setValueAtTime(0.001, now + i * 0.03);
          chimeGain.gain.linearRampToValueAtTime(0.1 / (i + 1), now + i * 0.03 + 0.03);
          chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

          chimeOsc.connect(chimeGain);
          chimeGain.connect(this.masterGain!);
          chimeOsc.start(now + i * 0.03);
          chimeOsc.stop(now + 1.25);
        });
      }
    } catch {
      // Ignored
    }
  }

  public speak(text: string, onEnd?: () => void) {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/\[.*?\]/g, ''); // strip direction brackets
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.95;
      utterance.pitch = 0.9;
      utterance.onend = () => {
        if (onEnd) onEnd();
      };
      utterance.onerror = () => {
        if (onEnd) onEnd();
      };
      window.speechSynthesis.speak(utterance);
    } else {
      if (onEnd) setTimeout(onEnd, 2500);
    }
  }

  public stopSpeaking() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}

export const ambientAudio = new AmbientAudioEngine();
