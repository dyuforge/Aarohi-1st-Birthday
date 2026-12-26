// Joyful Birthday Celebration Flute & Bell Loop Audio Engine (HTML5 <audio> WAV)

class BirthdayMusicEngine {
  private audio: HTMLAudioElement | null = null;
  private blobUrl: string | null = null;
  private isPlaying = false;
  private isMuted = false;
  private listeners: Set<() => void> = new Set();

  public subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  public getState() {
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
    };
  }

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      this.blobUrl = this.buildBirthdayMelodyWavUrl();
      this.audio = new Audio(this.blobUrl);
      this.audio.loop = true;
      this.audio.volume = 0.75;
      this.audio.muted = this.isMuted;
      this.audio.addEventListener('play', () => {
        this.isPlaying = true;
        this.notify();
      });
      this.audio.addEventListener('pause', () => {
        this.isPlaying = false;
        this.notify();
      });
    }
    return this.audio;
  }

  private buildBirthdayMelodyWavUrl(): string {
    const sampleRate = 22050;
    // Playful Happy Birthday + Indian pentatonic chime melody (C major)
    const notes: Array<[number, number]> = [
      [261.63, 0.32], [261.63, 0.25], [293.66, 0.52], [261.63, 0.52], [349.23, 0.52], [329.63, 0.95],
      [261.63, 0.32], [261.63, 0.25], [293.66, 0.52], [261.63, 0.52], [392.0, 0.52], [349.23, 0.95],
      [261.63, 0.32], [261.63, 0.25], [523.25, 0.52], [440.0, 0.52], [349.23, 0.52], [329.63, 0.52], [293.66, 0.95],
      [466.16, 0.32], [466.16, 0.25], [440.0, 0.52], [349.23, 0.52], [392.0, 0.52], [349.23, 1.05],
    ];
    const totalSec = notes.reduce((acc, n) => acc + n[1], 0);
    const numSamples = Math.floor(sampleRate * totalSec);
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    const writeString = (offset: number, str: string) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    let sampleIdx = 0;
    for (const [freq, dur] of notes) {
      const count = Math.floor(sampleRate * dur);
      for (let j = 0; j < count && sampleIdx < numSamples; j++) {
        const localT = j / sampleRate;
        const t = sampleIdx / sampleRate;
        const env = Math.min(1, localT / 0.02) * Math.exp(-localT * 3.4);
        const pad = 0.09 * Math.sin(2 * Math.PI * 130.81 * t) + 0.06 * Math.sin(2 * Math.PI * 196.0 * t);
        const bell =
          0.42 *
          env *
          (0.72 * Math.sin(2 * Math.PI * freq * localT) +
            0.22 * Math.sin(2 * Math.PI * freq * 2 * localT) +
            0.06 * Math.sin(2 * Math.PI * freq * 3 * localT));
        const val = Math.max(-1, Math.min(1, pad + bell));
        view.setInt16(44 + sampleIdx * 2, Math.floor(val * 32767), true);
        sampleIdx++;
      }
    }

    const blob = new Blob([buffer], { type: 'audio/wav' });
    return URL.createObjectURL(blob);
  }

  public playCelebrationChime() {
    this.startMusic();
  }

  public startMusic() {
    try {
      const audio = this.ensureAudio();
      audio.muted = this.isMuted;
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          this.isPlaying = true;
          this.notify();
        }).catch(() => {
          this.isPlaying = false;
          this.notify();
        });
      } else {
        this.isPlaying = true;
        this.notify();
      }
    } catch {
      // Ignore
    }
  }

  public pauseMusic() {
    if (this.audio) this.audio.pause();
    this.isPlaying = false;
    this.notify();
  }

  public togglePlay() {
    if (this.isPlaying) this.pauseMusic();
    else this.startMusic();
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.audio) this.audio.muted = this.isMuted;
    this.notify();
  }

  public isMutedState(): boolean {
    return this.isMuted;
  }
}

export const chimeEngine = new BirthdayMusicEngine();
