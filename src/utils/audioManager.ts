class AudioManager {
  private audio: HTMLAudioElement | null = null;

  init(src: string) {
    if (!this.audio) {
      this.audio = new Audio(src);
      this.audio.loop = true;
      this.audio.volume = 0;
    }
  }

  playBackground() {
    if (!this.audio) return;

    this.audio.muted = false;
    this.audio.play().catch(() => {});

    let volume = 0;
    const fade = setInterval(() => {
      if (this.audio && volume < 0.5) {
        volume += 0.05;
        this.audio.volume = volume;
      } else {
        clearInterval(fade);
      }
    }, 200);
  }

  toggle() {
    if (!this.audio) return;
    this.audio.paused ? this.audio.play() : this.audio.pause();
  }
}

export const audioManager = new AudioManager();