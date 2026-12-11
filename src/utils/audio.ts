// Web Audio API Procedural Sound Engine for MunchMelt
// 100% offline, zero external audio asset dependencies

class SoundEngine {
  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private masterGain: GainNode | null = null;

  private isMuted: boolean = false;
  private sfxVolume: number = 0.8;
  private musicVolume: number = 0.4;
  private isMusicPlaying: boolean = false;
  private musicInterval: number | null = null;

  constructor() {
    // AudioContext will be initialized on first user interaction
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();

      this.sfxGain.connect(this.masterGain);
      this.musicGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.updateVolumes();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolumes(sfx: number, music: number) {
    this.sfxVolume = Math.max(0, Math.min(1, sfx));
    this.musicVolume = Math.max(0, Math.min(1, music));
    this.updateVolumes();
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
    this.updateVolumes();
  }

  private updateVolumes() {
    if (!this.masterGain || !this.sfxGain || !this.musicGain || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.isMuted) {
      this.masterGain.gain.setValueAtTime(0, now);
    } else {
      this.masterGain.gain.setValueAtTime(1, now);
      this.sfxGain.gain.setValueAtTime(this.sfxVolume, now);
      this.musicGain.gain.setValueAtTime(this.musicVolume, now);
    }
  }

  // --- SOUND EFFECTS ---

  public playTap() {
    try {
      this.initContext();
      if (!this.ctx || !this.sfxGain || this.isMuted) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.05);
    } catch {
      // Audio autoplay policy fallback
    }
  }

  public playPickup() {
    try {
      this.initContext();
      if (!this.ctx || !this.sfxGain || this.isMuted) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(550, now + 0.09);

      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch {}
  }

  public playPlace() {
    try {
      this.initContext();
      if (!this.ctx || !this.sfxGain || this.isMuted) return;

      const now = this.ctx.currentTime;

      // Tabla "Dha" resonance: deep sine sweep
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.14);

      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.14);
    } catch {}
  }

  public playLineClear(combo: number = 1) {
    try {
      this.initContext();
      if (!this.ctx || !this.sfxGain || this.isMuted) return;

      const now = this.ctx.currentTime;
      // Indian classical pentatonic scale frequencies (Sa, Re, Ga, Pa, Dha, High Sa, High Re, High Ga)
      const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];
      const baseIdx = Math.min(scale.length - 4, (combo - 1) * 2);

      // Play 3 rapid harmonious bell tones
      for (let i = 0; i < 3; i++) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const freq = scale[baseIdx + i];

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);

        gain.gain.setValueAtTime(0.4, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.005, now + i * 0.06 + 0.35);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.35);
      }
    } catch {}
  }

  public playCombo(comboCount: number) {
    try {
      this.initContext();
      if (!this.ctx || !this.sfxGain || this.isMuted) return;

      const now = this.ctx.currentTime;

      // Resonant Dhol drum thump
      const oscLow = this.ctx.createOscillator();
      const gainLow = this.ctx.createGain();
      oscLow.type = 'triangle';
      oscLow.frequency.setValueAtTime(140, now);
      oscLow.frequency.exponentialRampToValueAtTime(40, now + 0.3);

      gainLow.gain.setValueAtTime(0.6, now);
      gainLow.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

      oscLow.connect(gainLow);
      gainLow.connect(this.sfxGain);
      oscLow.start(now);
      oscLow.stop(now + 0.3);

      // Sitar style upward chime glide
      const oscChime = this.ctx.createOscillator();
      const gainChime = this.ctx.createGain();
      oscChime.type = 'sine';
      oscChime.frequency.setValueAtTime(440 * (1 + comboCount * 0.2), now + 0.05);
      oscChime.frequency.exponentialRampToValueAtTime(880 * (1 + comboCount * 0.2), now + 0.4);

      gainChime.gain.setValueAtTime(0.45, now + 0.05);
      gainChime.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

      oscChime.connect(gainChime);
      gainChime.connect(this.sfxGain);
      oscChime.start(now + 0.05);
      oscChime.stop(now + 0.4);
    } catch {}
  }

  public playPowerUp(type: string) {
    try {
      this.initContext();
      if (!this.ctx || !this.sfxGain || this.isMuted) return;

      const now = this.ctx.currentTime;

      if (type === 'sweetBomb' || type === 'chutneyBlast') {
        // Boom + sizzle
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.4);

        gain.gain.setValueAtTime(0.6, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (type === 'goldenPlate') {
        // Majestic royal thali chime
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          if (!this.ctx || !this.sfxGain) return;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.04);
          gain.gain.setValueAtTime(0.35, now + i * 0.04);
          gain.gain.exponentialRampToValueAtTime(0.005, now + i * 0.04 + 0.6);
          osc.connect(gain);
          gain.connect(this.sfxGain);
          osc.start(now + i * 0.04);
          osc.stop(now + i * 0.04 + 0.6);
        });
      } else {
        // Shimmer / Shuffle / Extra Bite
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.linearRampToValueAtTime(700, now + 0.2);

        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.2);
      }
    } catch {}
  }

  public playCoin() {
    try {
      this.initContext();
      if (!this.ctx || !this.sfxGain || this.isMuted) return;

      const now = this.ctx.currentTime;
      [987.77, 1318.51].forEach((freq, idx) => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.35, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.08 + 0.2);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.2);
      });
    } catch {}
  }

  public playGameOver() {
    try {
      this.initContext();
      if (!this.ctx || !this.sfxGain || this.isMuted) return;

      const now = this.ctx.currentTime;
      const notes = [392.0, 349.23, 311.13, 261.63]; // Descending minor cadence
      notes.forEach((freq, idx) => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);

        gain.gain.setValueAtTime(0.4, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.12 + 0.35);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.35);
      });
    } catch {}
  }

  public playVictory() {
    try {
      this.initContext();
      if (!this.ctx || !this.sfxGain || this.isMuted) return;

      const now = this.ctx.currentTime;
      const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99]; // Triumphant major arpeggio
      notes.forEach((freq, idx) => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.4, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.08 + 0.4);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.4);
      });
    } catch {}
  }

  // --- PROCEDURAL INDIAN ARCADE BACKGROUND MUSIC ---
  public startMusic() {
    if (this.isMusicPlaying) return;
    this.initContext();
    this.isMusicPlaying = true;

    // Raga Bilawal inspired bright playful melody notes
    const melodyScale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    let step = 0;

    const playMusicStep = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.musicGain || this.isMuted) return;

      const now = this.ctx.currentTime;

      // 1. Warm Indian Tanpura Drone (every 4 beats)
      if (step % 4 === 0) {
        const droneOsc = this.ctx.createOscillator();
        const droneGain = this.ctx.createGain();
        droneOsc.type = 'sine';
        droneOsc.frequency.setValueAtTime(130.81, now); // Sa (C3)
        droneGain.gain.setValueAtTime(0.12, now);
        droneGain.gain.exponentialRampToValueAtTime(0.005, now + 1.2);
        droneOsc.connect(droneGain);
        droneGain.connect(this.musicGain);
        droneOsc.start(now);
        droneOsc.stop(now + 1.2);

        // Fifth (Pa - 196Hz)
        const paOsc = this.ctx.createOscillator();
        const paGain = this.ctx.createGain();
        paOsc.type = 'sine';
        paOsc.frequency.setValueAtTime(196.0, now);
        paGain.gain.setValueAtTime(0.08, now);
        paGain.gain.exponentialRampToValueAtTime(0.005, now + 1.2);
        paOsc.connect(paGain);
        paGain.connect(this.musicGain);
        paOsc.start(now);
        paOsc.stop(now + 1.2);
      }

      // 2. Playful marimba melodic phrase
      const melodyNote = melodyScale[(step * 2 + (step % 3)) % melodyScale.length];
      const melOsc = this.ctx.createOscillator();
      const melGain = this.ctx.createGain();
      melOsc.type = 'triangle';
      melOsc.frequency.setValueAtTime(melodyNote, now);
      melGain.gain.setValueAtTime(0.1, now);
      melGain.gain.exponentialRampToValueAtTime(0.005, now + 0.28);
      melOsc.connect(melGain);
      melGain.connect(this.musicGain);
      melOsc.start(now);
      melOsc.stop(now + 0.28);

      // 3. Gentle Tabla rhythmic tick
      if (step % 2 === 1) {
        const tablaOsc = this.ctx.createOscillator();
        const tablaGain = this.ctx.createGain();
        tablaOsc.type = 'sine';
        tablaOsc.frequency.setValueAtTime(260, now);
        tablaOsc.frequency.exponentialRampToValueAtTime(90, now + 0.07);
        tablaGain.gain.setValueAtTime(0.07, now);
        tablaGain.gain.exponentialRampToValueAtTime(0.005, now + 0.07);
        tablaOsc.connect(tablaGain);
        tablaGain.connect(this.musicGain);
        tablaOsc.start(now);
        tablaOsc.stop(now + 0.07);
      }

      step++;
    };

    // 240ms interval (~125 BPM arcade tempo)
    this.musicInterval = window.setInterval(playMusicStep, 260);
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  public triggerHaptic(durationMs = 25) {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(durationMs);
      } catch {}
    }
  }
}

export const soundEngine = new SoundEngine();
