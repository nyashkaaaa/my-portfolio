// MusicPlayer (FR-11, NFR-06, AC-15, AC-16).
// Nothing plays and nothing downloads until the visitor presses Play: the <audio> element
// and its src are created only then. State (playing, volume, muted) is saved in localStorage,
// the position in sessionStorage, so the music continues on the next page.

import { SettingsStore } from './settings.js';
import { apply } from './i18n.js';

// TODO: add a freely licensed track (CC0 or similar) here and credit it in the footer.
const TRACK_URL = new URL('../assets/audio/background.mp3', import.meta.url);

class MusicPlayer {
  constructor() {
    this.audio = null;
    this.state = SettingsStore.getMusic();
    this.waitingForGesture = false;
    this.lastPositionSave = 0;
  }

  init() {
    document.addEventListener('click', (event) => {
      if (event.target.closest('[data-player-toggle]')) this.toggle();
      else if (event.target.closest('[data-player-mute]')) this.toggleMute();
    });

    document.addEventListener('input', (event) => {
      const range = event.target.closest('[data-player-volume]');
      if (range) this.setVolume(Number(range.value));
    });

    document.addEventListener('langchange', () => this.render());
    window.addEventListener('pagehide', () => this.savePosition(true));

    this.render();

    // Music was playing on the previous page (AC-16).
    if (this.state.playing) this.resume();
  }

  ensureAudio() {
    if (this.audio) return this.audio;
    const audio = new Audio();
    audio.preload = 'auto';
    audio.loop = true;
    const start = SettingsStore.getPosition();
    if (start > 0) {
      audio.addEventListener(
        'loadedmetadata',
        () => {
          if (start < audio.duration) audio.currentTime = start;
        },
        { once: true },
      );
    }
    audio.addEventListener('timeupdate', () => this.savePosition(false));
    // Keep the buttons right when the system media keys pause or play the track.
    audio.addEventListener('play', () => this.render());
    audio.addEventListener('pause', () => this.render());
    audio.src = TRACK_URL.href;
    this.audio = audio;
    this.applyVolume();
    return audio;
  }

  applyVolume() {
    if (!this.audio) return;
    // iOS Safari ignores .volume (hardware buttons only); mute still works there.
    this.audio.volume = this.state.volume / 100;
    this.audio.muted = this.state.muted;
  }

  async play() {
    const audio = this.ensureAudio();
    this.waitingForGesture = false;
    try {
      await audio.play();
      this.state.playing = true;
    } catch (error) {
      this.state.playing = false;
      if (error && error.name !== 'NotAllowedError' && error.name !== 'AbortError') {
        // File missing or unsupported: stay paused.
        this.audio = null;
      }
    }
    this.save();
    this.render();
  }

  pause() {
    if (this.audio) this.audio.pause();
    this.savePosition(true);
    this.state.playing = false;
    this.waitingForGesture = false;
    this.save();
    this.render();
  }

  toggle() {
    if (this.state.playing && this.audio && !this.audio.paused) this.pause();
    else this.play();
  }

  /**
   * Try to continue after a page change. Most browsers block sound before the visitor
   * interacts with the new page; then playback resumes on the first click or key press.
   */
  async resume() {
    const audio = this.ensureAudio();
    try {
      await audio.play();
      this.render();
    } catch {
      this.waitingForGesture = true;
      this.render();
      const onGesture = (event) => {
        document.removeEventListener('pointerdown', onGesture, true);
        document.removeEventListener('keydown', onGesture, true);
        if (!this.waitingForGesture) return;
        // A click on the play button itself is handled by toggle().
        if (event.target.closest && event.target.closest('[data-player-toggle]')) return;
        this.play();
      };
      document.addEventListener('pointerdown', onGesture, true);
      document.addEventListener('keydown', onGesture, true);
    }
  }

  setVolume(value) {
    this.state.volume = Math.min(100, Math.max(0, Math.round(value)));
    if (this.state.volume > 0 && this.state.muted) this.state.muted = false;
    this.applyVolume();
    this.save();
    this.render();
  }

  toggleMute() {
    this.state.muted = !this.state.muted;
    this.applyVolume();
    this.save();
    this.render();
  }

  isAudible() {
    return Boolean(this.audio && !this.audio.paused);
  }

  save() {
    SettingsStore.setMusic(this.state);
  }

  savePosition(force) {
    if (!this.audio) return;
    const now = Date.now();
    if (!force && now - this.lastPositionSave < 2000) return;
    this.lastPositionSave = now;
    SettingsStore.setPosition(this.audio.currentTime || 0);
  }

  render() {
    const playing = this.isAudible();

    document.querySelectorAll('[data-player-toggle]').forEach((button) => {
      button.dataset.state = playing ? 'playing' : 'paused';
      button.dataset.i18nAttr = `aria-label:${playing ? 'player.pause' : 'player.play'}`;
      apply(button.parentElement);
    });

    document.querySelectorAll('[data-player-volume]').forEach((range) => {
      range.value = String(this.state.volume);
      range.setAttribute('aria-valuetext', `${this.state.volume} %`);
    });

    document.querySelectorAll('[data-player-mute]').forEach((button) => {
      button.setAttribute('aria-pressed', String(this.state.muted));
    });
  }
}

export const player = new MusicPlayer();
