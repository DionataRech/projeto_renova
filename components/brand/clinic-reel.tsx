"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { CarouselSlideActive } from "./focus-carousel";
import styles from "./treatments.module.css";

type ReelEntry = { video: HTMLVideoElement; active: boolean; manualPause: boolean };
const reels = new Set<ReelEntry>();
let pendingFrame = 0;

function schedulePlayback() {
  if (pendingFrame) return;
  pendingFrame = requestAnimationFrame(() => {
    pendingFrame = 0;
    let selected: ReelEntry | undefined;
    let distance = Infinity;
    if (!document.hidden) for (const entry of reels) {
      const rect = entry.video.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0));
      if (!entry.active || rect.height === 0 || visibleHeight / rect.height < .55) continue;
      const nextDistance = Math.abs(rect.top + rect.height / 2 - innerHeight / 2);
      if (nextDistance < distance) { selected = entry; distance = nextDistance; }
    }
    for (const entry of reels) {
      if (entry === selected && !entry.manualPause) {
        if (entry.video.paused) void entry.video.play().catch(() => {});
      } else if (!entry.video.paused) entry.video.pause();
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
    const record: ReelEntry = { video: video.current, active, manualPause: false };
    entry.current = record;
    reels.add(record);
    const observer = new IntersectionObserver(schedulePlayback, { threshold: [0, .35, .55, .75, 1] });
    observer.observe(record.video);
    window.addEventListener("scroll", schedulePlayback, { passive: true });
    window.addEventListener("resize", schedulePlayback);
    document.addEventListener("visibilitychange", schedulePlayback);
    schedulePlayback();
    return () => {
      record.video.pause(); reels.delete(record); observer.disconnect();
      window.removeEventListener("scroll", schedulePlayback);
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
    <figure className={styles.reel}>
      <div className={styles.reelFrame}>
        {part && <span className={styles.reelPart} aria-hidden="true">Parte {part}</span>}
        <video ref={video} src={`/media/tratamentos/${id}.mp4`} poster={`/images/tratamentos/${id}.webp`}
          aria-label={title} muted={muted} loop playsInline preload="none"
          onPlay={() => setPaused(false)} onPause={() => setPaused(true)} onError={() => setFailed(true)} />
        <div className={styles.reelControls}>
          <button type="button" aria-label={`${paused ? "Reproduzir" : "Pausar"}: ${title}`} onClick={() => {
            if (!video.current || !entry.current) return;
            entry.current.manualPause = !video.current.paused;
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
