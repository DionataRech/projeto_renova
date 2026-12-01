"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { CarouselSlideActive } from "./focus-carousel";
import styles from "./treatments.module.css";

type ReelEntry = { video: HTMLVideoElement; active: boolean; manualPause: boolean; wanted: boolean; starting: boolean };
const reels = new Set<ReelEntry>();
let pendingFrame = 0;
let preferred: ReelEntry | null = null;

function startPlayback(entry: ReelEntry) {
  if (entry.starting || !entry.video.paused) return;
  entry.starting = true;
  void entry.video.play().catch(async () => {
    if (!entry.wanted) return;
    // A browser may require muting again before a programmatic playback attempt.
    entry.video.muted = true;
    try { await entry.video.play(); } catch { /* Keep the manual play control available. */ }
  }).finally(() => {
    entry.starting = false;
    if (!entry.wanted) entry.video.pause();
  });
}

function schedulePlayback() {
  if (pendingFrame) return;
  pendingFrame = requestAnimationFrame(() => {
    pendingFrame = 0;
    let selected: ReelEntry | undefined;
    let distance = Infinity;
    const viewportTop = window.visualViewport?.offsetTop || 0;
    const viewportHeight = window.visualViewport?.height || innerHeight;
    if (!document.hidden) for (const entry of reels) {
      const rect = entry.video.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(rect.bottom, viewportTop + viewportHeight) - Math.max(rect.top, viewportTop));
      if (!entry.active || rect.height === 0 || visibleHeight / Math.min(rect.height, viewportHeight) < .35) continue;
      const nextDistance = entry === preferred ? -1 : Math.abs(rect.top + rect.height / 2 - viewportTop - viewportHeight / 2);
      if (nextDistance < distance) { selected = entry; distance = nextDistance; }
    }
    for (const entry of reels) {
      entry.wanted = entry === selected && !entry.manualPause;
      if (entry.wanted) startPlayback(entry);
      else {
        if (!entry.video.paused || entry.starting) entry.video.pause();
        if (entry !== selected) entry.manualPause = false;
      }
    }
  });
}

export function ClinicReel({ id, title, part }: { id: string; title: string; part?: number; autoPlay?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const entry = useRef<ReelEntry | null>(null);
  const active = useContext(CarouselSlideActive);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!video.current) return;
    const record: ReelEntry = { video: video.current, active, manualPause: false, wanted: false, starting: false };
    record.video.defaultMuted = true;
    record.video.muted = true;
    entry.current = record;
    reels.add(record);
    const observer = new IntersectionObserver(schedulePlayback, { threshold: [0, .35, .55, .75, 1] });
    observer.observe(record.video);
    window.addEventListener("scroll", schedulePlayback, { passive: true, capture: true });
    window.visualViewport?.addEventListener("scroll", schedulePlayback);
    window.visualViewport?.addEventListener("resize", schedulePlayback);
    window.addEventListener("pageshow", schedulePlayback);
    record.video.addEventListener("canplay", schedulePlayback);
    record.video.addEventListener("loadeddata", schedulePlayback);
    window.addEventListener("resize", schedulePlayback);
    document.addEventListener("visibilitychange", schedulePlayback);
    schedulePlayback();
    return () => {
      record.wanted = false; record.video.pause(); reels.delete(record); observer.disconnect();
      window.removeEventListener("scroll", schedulePlayback, true);
      window.visualViewport?.removeEventListener("scroll", schedulePlayback);
      window.visualViewport?.removeEventListener("resize", schedulePlayback);
      window.removeEventListener("pageshow", schedulePlayback);
      record.video.removeEventListener("canplay", schedulePlayback);
      record.video.removeEventListener("loadeddata", schedulePlayback);
      if (preferred === record) preferred = null;
      window.removeEventListener("resize", schedulePlayback);
      document.removeEventListener("visibilitychange", schedulePlayback);
      schedulePlayback();
    };
  // The active slide is updated separately so swiping does not recreate the player.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (entry.current) { entry.current.active = active; entry.current.manualPause = false; }
    schedulePlayback();
  }, [active]);

  return (
    <figure className={styles.reel} onPointerEnter={() => { preferred = entry.current; schedulePlayback(); }}
      onPointerLeave={() => { if (preferred === entry.current) preferred = null; schedulePlayback(); }}
      onFocusCapture={() => { preferred = entry.current; schedulePlayback(); }}
      onBlurCapture={() => { if (preferred === entry.current) preferred = null; schedulePlayback(); }}>
      <div className={styles.reelFrame}>
        {part && <span className={styles.reelPart} aria-hidden="true">Parte {part}</span>}
        <video ref={video} src={`/media/tratamentos/${id}.mp4`} poster={`/images/tratamentos/${id}.webp`}
          aria-label={title} muted={muted} loop playsInline preload="metadata"
          onVolumeChange={() => { if (video.current) setMuted(video.current.muted); }}
          onPlay={() => setPaused(false)} onPause={() => setPaused(true)} onError={() => setFailed(true)} />
        <div className={styles.reelControls}>
          <button type="button" aria-label={`${paused ? "Reproduzir" : "Pausar"}: ${title}`} onClick={() => {
            if (!video.current || !entry.current) return;
            entry.current.manualPause = !video.current.paused;
            entry.current.wanted = !entry.current.manualPause;
            if (video.current.paused) {
              reels.forEach(other => { if (other !== entry.current) other.video.pause(); });
              void video.current.play().catch(() => setPaused(true));
            } else video.current.pause();
          }}>{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</button>
          <button type="button" aria-label={`${muted ? "Ativar" : "Desativar"} som: ${title}`} aria-pressed={!muted}
            onClick={() => setMuted(value => !value)}>{muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}</button>
        </div>
      </div>
      {failed && <p role="status">Não foi possível carregar o vídeo. Tente atualizar a página.</p>}
    </figure>
  );
}
