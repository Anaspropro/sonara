"use client";

import type { FinishId } from "@/types/product";

export interface PopTrack {
  id: string;
  title: string;
  artist: string;
  license: string;
  url: string;
}

export const POP_TRACKS: PopTrack[] = [
  {
    id: "all-my-life",
    title: "All my life",
    artist: "lil durk",
    license: "CC0 1.0",
    url: "/audio/all_my_life.mp3",
  },
  {
    id: "lost-in-a-dream",
    title: "Lost in a Dream",
    artist: "Eternity Arcade",
    license: "CC BY 4.0",
    url: "/audio/lost-in-a-dream-pop.opus",
  },
];

const SEGMENT_DURATION_MS = 20_000;
const SEGMENT_DURATION_SEC = 20;

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private musicPlaying = false;
  private musicPinned = false;
  private isHovering = false;
  private currentTrackIndex = 0;
  private audioEl: HTMLAudioElement | null = null;
  private segmentTimerId: number | null = null;

  private muteListeners = new Set<(muted: boolean) => void>();
  private musicListeners = new Set<(playing: boolean) => void>();
  private trackListeners = new Set<(track: PopTrack) => void>();

  constructor() {
    if (typeof window !== "undefined") {
      const unlock = () => {
        if (!this.muted && this.ctx && this.ctx.state === "suspended") {
          void this.ctx.resume();
        }
      };
      window.addEventListener("pointerdown", unlock, { passive: true });
      window.addEventListener("touchstart", unlock, { passive: true });
      window.addEventListener("keydown", unlock, { passive: true });
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === "undefined" || this.muted) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private ensureAudioEl(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    const track = POP_TRACKS[this.currentTrackIndex];
    if (!this.audioEl) {
      this.audioEl = new Audio(track.url);
      this.audioEl.loop = false;
      this.audioEl.volume = 0.65;
      this.audioEl.preload = "metadata";
      this.audioEl.addEventListener("ended", () => {
        this.handleSegmentComplete();
      });
    } else if (!this.audioEl.src.endsWith(track.url)) {
      this.audioEl.src = track.url;
    }
    return this.audioEl;
  }

  private clearSegmentTimer(): void {
    if (this.segmentTimerId !== null) {
      window.clearTimeout(this.segmentTimerId);
      this.segmentTimerId = null;
    }
  }

  private seekRandomAndPlay(audio: HTMLAudioElement, pinned: boolean): void {
    const startFromRandom = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        const maxStart = Math.max(0, audio.duration - SEGMENT_DURATION_SEC);
        audio.currentTime = Math.random() * maxStart;
      } else {
        audio.currentTime = 0;
      }

      this.clearSegmentTimer();
      this.segmentTimerId = window.setTimeout(() => {
        this.handleSegmentComplete();
      }, SEGMENT_DURATION_MS);

      void audio.play().catch(() => {
        if (!pinned) {
          this.clearSegmentTimer();
          this.musicPlaying = false;
          this.notifyMusic();
        }
      });
    };

    if (audio.readyState >= 1 && Number.isFinite(audio.duration) && audio.duration > 0) {
      startFromRandom();
    } else {
      const onMeta = () => {
        audio.removeEventListener("loadedmetadata", onMeta);
        startFromRandom();
      };
      audio.addEventListener("loadedmetadata", onMeta);
      audio.load();
    }
  }

  private handleSegmentComplete(): void {
    this.clearSegmentTimer();
    if (!this.musicPlaying || this.muted) return;

    if (this.musicPinned || this.isHovering) {
      // Automatically move to the next track and play its random 20s
      this.currentTrackIndex = (this.currentTrackIndex + 1) % POP_TRACKS.length;
      this.notifyTrack();
      const audio = this.ensureAudioEl();
      if (audio) {
        audio.pause();
        this.seekRandomAndPlay(audio, this.musicPinned);
      }
    } else {
      // Finite click/touch preview finished: stop and queue next track for next interaction
      this.currentTrackIndex = (this.currentTrackIndex + 1) % POP_TRACKS.length;
      this.notifyTrack();
      this.stopMusic(true);
    }
  }

  public getCurrentTrack(): PopTrack {
    return POP_TRACKS[this.currentTrackIndex];
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public isMusicPlaying(): boolean {
    return this.musicPlaying;
  }

  public setMuted(next: boolean): void {
    this.muted = next;
    if (next) {
      this.stopMusic(true);
      if (this.ctx) {
        void this.ctx.suspend();
      }
    } else if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    this.muteListeners.forEach((cb) => cb(this.muted));
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    if (!this.muted) {
      this.playUiTick();
    }
    return this.muted;
  }

  public subscribe(cb: (muted: boolean) => void): () => void {
    this.muteListeners.add(cb);
    return () => {
      this.muteListeners.delete(cb);
    };
  }

  public subscribeMusic(cb: (playing: boolean) => void): () => void {
    this.musicListeners.add(cb);
    return () => {
      this.musicListeners.delete(cb);
    };
  }

  public subscribeTrack(cb: (track: PopTrack) => void): () => void {
    this.trackListeners.add(cb);
    return () => {
      this.trackListeners.delete(cb);
    };
  }

  private notifyMusic(): void {
    this.musicListeners.forEach((cb) => cb(this.musicPlaying));
  }

  private notifyTrack(): void {
    const track = this.getCurrentTrack();
    this.trackListeners.forEach((cb) => cb(track));
  }

  public nextTrack(): PopTrack {
    const wasPlaying = this.musicPlaying;
    this.clearSegmentTimer();
    this.currentTrackIndex = (this.currentTrackIndex + 1) % POP_TRACKS.length;
    const track = this.getCurrentTrack();
    this.notifyTrack();

    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.src = track.url;
      if (wasPlaying && !this.muted) {
        this.seekRandomAndPlay(this.audioEl, this.musicPinned);
      }
    }
    return track;
  }

  /**
   * Switches to the next track in the playlist and plays a random 20s segment
   * (continuing to the next track if pinned by the navbar/section play button).
   */
  public playAnotherTrack(): PopTrack {
    const track = this.nextTrack();
    if (!this.muted) {
      if (this.musicPinned) {
        const audio = this.ensureAudioEl();
        if (audio) {
          this.seekRandomAndPlay(audio, true);
        }
      } else {
        this.playMusicPhrase(0);
      }
    }
    return track;
  }

  /**
   * Starts playing a random 20s segment of the selected pop track,
   * automatically advancing to the next track when 20s completes.
   */
  public startMusic(pinned = true): void {
    if (this.muted) return;
    const audio = this.ensureAudioEl();
    if (!audio) return;

    if (pinned) {
      this.musicPinned = true;
    }

    if (!this.musicPlaying) {
      this.musicPlaying = true;
      this.notifyMusic();
    }

    this.seekRandomAndPlay(audio, pinned);
  }

  public stopMusic(force = false): void {
    if (!force && this.musicPinned) return;
    this.musicPinned = false;
    this.clearSegmentTimer();

    if (this.audioEl && !this.audioEl.paused) {
      this.audioEl.pause();
    }

    if (this.musicPlaying) {
      this.musicPlaying = false;
      this.notifyMusic();
    }
  }

  public toggleMusic(): boolean {
    if (this.musicPlaying) {
      this.stopMusic(true);
    } else {
      if (this.muted) {
        this.setMuted(false);
      }
      this.startMusic(true);
    }
    return this.musicPlaying;
  }

  public startHoverMusic(): void {
    this.isHovering = true;
    if (!this.musicPinned && !this.muted) {
      this.startMusic(false);
    }
  }

  public stopHoverMusic(): void {
    this.isHovering = false;
    if (!this.musicPinned) {
      this.stopMusic(false);
    }
  }

  /**
   * Plays a random 20s pop music segment on image click/touch
   * without looping continuously on its own.
   */
  public playMusicPhrase(pan = 0): void {
    if (this.muted) return;
    this.playSpatialChime(pan);

    const audio = this.ensureAudioEl();
    if (!audio) return;

    if (!this.musicPinned) {
      this.musicPlaying = true;
      this.notifyMusic();
      this.seekRandomAndPlay(audio, false);
    }
  }

  /**
   * Plays a subtle spatial-audio harmonic chime on click/touch.
   */
  public playSpatialChime(pan = 0): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.8);

    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.08, now + 0.02);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    if (panner) {
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), now);
      filter.connect(panner);
      panner.connect(master);
    } else {
      filter.connect(master);
    }
    master.connect(ctx.destination);

    const freqs = [261.63, 392.0, 587.33];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const voiceGain = ctx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.025);
      voiceGain.gain.setValueAtTime(0.22 / (idx + 1), now + idx * 0.025);

      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start(now + idx * 0.025);
      osc.stop(now + 0.9);
    });
  }

  /**
   * Plays an acoustic transition sweep for ANC Focus Mode vs Ambient Mode.
   */
  public playAncTransition(active: boolean): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sine";
    filter.type = "bandpass";
    filter.Q.setValueAtTime(3.2, now);

    if (active) {
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.45);
      filter.frequency.setValueAtTime(900, now);
      filter.frequency.exponentialRampToValueAtTime(180, now + 0.45);
    } else {
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.45);
      filter.frequency.setValueAtTime(220, now);
      filter.frequency.exponentialRampToValueAtTime(1200, now + 0.45);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.52);
  }

  /**
   * Plays a subtle material-voiced resonance when switching headphone finishes.
   */
  public playFinishTone(finishId: FinishId): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const baseFreq =
      finishId === "silver" ? 740 : finishId === "midnight" ? 440 : 310;

    osc.type = finishId === "silver" ? "triangle" : "sine";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.12, now + 0.18);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.3);
  }

  /**
   * Subtle tactile UI tick for interactive controls.
   */
  public playUiTick(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.06);
  }
}

export const soundEngine = new SoundEngine();
