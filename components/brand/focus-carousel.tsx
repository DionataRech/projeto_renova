"use client";

import { Children, createContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import styles from "./focus-carousel.module.css";

export const CarouselSlideActive = createContext(true);

export function FocusCarousel({ children, label, video = false, onNavigate, selectedIndex, width }: {
  children: ReactNode;
  label: string;
  video?: boolean;
  onNavigate?: () => void;
  selectedIndex?: number | null;
  width?: string;
}) {
  const [viewport, api] = useEmblaCarousel({ loop: true, align: 'center', duration: 28 });
  const active = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const items = Children.toArray(children);
  const slides = items.length === 2 ? [...items, ...items, ...items] : items;

  useEffect(() => {
    if (!api) return;
    const sync = () => {
      const index = api.selectedScrollSnap();
      setActiveIndex(index);
      if (active.current !== index) {
        active.current = index;
        onNavigate?.();
      }
    };
    sync();
    api.on('select', sync).on('reInit', sync);
    return () => { api.off('select', sync).off('reInit', sync); };
  }, [api, onNavigate]);

  useEffect(() => {
    if (selectedIndex != null) api?.scrollTo(selectedIndex, true);
  }, [api, selectedIndex]);

  function move(direction: number) {
    onNavigate?.();
    const jump = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (direction < 0) api?.scrollPrev(jump);
    else api?.scrollNext(jump);
  }

  return (
    <div className={`${styles.carousel} ${video ? styles.videoCarousel : ''}`} style={width ? { "--slide-width": width } as CSSProperties : undefined}>
      <div ref={viewport} className={styles.carouselViewport} role="region" aria-roledescription="carrossel"
        aria-label={label} tabIndex={0} onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        <div className={styles.carouselTrack}>
          {slides.map((child, index) => (
            <div key={index} className={styles.slide} data-active={index === activeIndex}
              role="group" aria-roledescription="item" aria-label={`${index % items.length + 1} de ${items.length}`}
              onClick={() => {
                if (index !== active.current) api?.scrollTo(index, window.matchMedia('(prefers-reduced-motion: reduce)').matches);
              }}>
              <div className={styles.slideContent} inert={index !== activeIndex}>
                <CarouselSlideActive.Provider value={index === activeIndex}>{child}</CarouselSlideActive.Provider>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button type="button" className={`${styles.carouselArrow} ${styles.previous}`} disabled={!api}
        aria-label={`Anterior: ${label}`} onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
      <button type="button" className={`${styles.carouselArrow} ${styles.next}`} disabled={!api}
        aria-label={`Próximo: ${label}`} onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
    </div>
  );
}
