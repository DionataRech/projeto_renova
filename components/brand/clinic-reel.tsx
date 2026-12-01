"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import styles from "./treatments.module.css";

export function ClinicReel({ id, title, autoPlay = false }: { id: string; title: string; autoPlay?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (video.current) setPaused(video.current.paused);
  }, []);

  return (
    <figure className={styles.reel}>
      <div className={styles.reelFrame}>
        <video ref={video} src={`/media/tratamentos/${id}.mp4`} poster={`/images/tratamentos/${id}.webp`}
          aria-label={title} autoPlay={autoPlay} muted={muted} loop playsInline preload={autoPlay ? "metadata" : "none"}
          onPlay={() => {
            setPaused(false);
            document.querySelectorAll<HTMLVideoElement>("video").forEach(other => { if (other !== video.current) other.pause(); });
          }} onPause={() => setPaused(true)} onError={() => setFailed(true)} />
        <div className={styles.reelControls}>
          <button type="button" aria-label={`${paused ? "Reproduzir" : "Pausar"}: ${title}`} onClick={() => {
            if (video.current?.paused) void video.current.play().catch(() => setPaused(true));
            else video.current?.pause();
          }}>{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</button>
          <button type="button" aria-label={`${muted ? "Ativar" : "Desativar"} som: ${title}`} aria-pressed={!muted}
            onClick={() => setMuted(value => !value)}>{muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}</button>
        </div>
      </div>
      {failed && <p role="status">Assista à publicação pelo link abaixo.</p>}
      <figcaption><a href={`https://www.instagram.com/reel/${id}/`} target="_blank" rel="noopener noreferrer"
        aria-label={`Ver no Instagram: ${title}`}>Ver no Instagram</a></figcaption>
    </figure>
  );
}
