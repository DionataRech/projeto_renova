"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPinPen, Play, Star, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { RenovaLogo } from "@/components/brand/renova-logo";
import bio from "../linkbio/page.module.css";
import styles from "./page.module.css";

const videos = ["DUVyAQlALpo", "DQxZBfLCYuS", "DNs5iSgwFdR", "DNWiuL0NzA3", "DKkw2wpS_QS", "DFq78xptW2F", "C_1AUl2SaLy"];
const messages = Array.from({ length: 8 }, (_, i) => `/images/testmonials/${i + 1}.webp`);
const whatsapp = "https://api.whatsapp.com/send/?phone=555196490632&text=" +
  encodeURIComponent("Olá! Vi os depoimentos da Renova e gostaria de agendar uma avaliação.");
const reviews = [
  { author: "Camila Loch", initials: "CL", text: "Melhor experiência e referência em estética da região! Talia tem mãos de fada! Super recomendo ✨" },
  { author: "Adriana Potura", initials: "AP", text: "Melhor lugar para quem decide cuidar do seu corpo Profissionais capacitadas, queridas, as melhores! Ambiente acolhedor. Sempre nos recebem com sorriso no rosto.Super indico pra você que quer virar a chave e fazer alguma coisa por você!!!E o melhor sempre tem uma promoção, aproveitem !! ❤️." },
  { author: "Berenice Taques", initials: "BT", text: "Clinica maravilhosaaaa...atendimento espetacular...super indico !!" },
];

function Carousel({ children, label, video = false, onNavigate }: {
  children: ReactNode;
  label: string;
  video?: boolean;
  onNavigate?: () => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const active = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const slides = Children.toArray(children);

  function center(index: number, behavior: ScrollBehavior = 'smooth') {
    const element = viewport.current;
    const slide = element?.children[index] as HTMLElement | undefined;
    if (!element || !slide) return;
    if (index !== active.current) onNavigate?.();
    element.scrollTo({
      left: slide.offsetLeft + slide.offsetWidth / 2 - element.clientWidth / 2,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : behavior,
    });
  }

  function checkCenter() {
    const element = viewport.current;
    if (!element) return;
    const middle = element.scrollLeft + element.clientWidth / 2;
    let closest = 0;
    let distance = Infinity;
    Array.from(element.children).forEach((child, index) => {
      const slide = child as HTMLElement;
      const difference = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - middle);
      if (difference < distance) { closest = index; distance = difference; }
    });
    if (closest !== active.current) {
      active.current = closest;
      setActiveIndex(closest);
      onNavigate?.();
    }
  }

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(() => center(active.current, 'instant'));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function move(direction: number) {
    center(Math.max(0, Math.min(slides.length - 1, active.current + direction)));
  }

  return (
    <div className={`${styles.carousel} ${video ? styles.videoCarousel : ''}`}>
      <div ref={viewport} className={styles.carouselViewport} role="region" aria-roledescription="carrossel"
        aria-label={label} tabIndex={0} onScroll={checkCenter} onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        {slides.map((child, index) => (
          <div key={index} className={styles.slide} data-active={index === activeIndex}
            role="group" aria-roledescription="item" aria-label={`${index + 1} de ${slides.length}`}
            onClick={() => { if (index !== active.current) center(index); }}>
            <div inert={index !== activeIndex}>{child}</div>
          </div>
        ))}
      </div>
      <button type="button" className={`${styles.carouselArrow} ${styles.previous}`} disabled={activeIndex === 0}
        aria-label={`Anterior: ${label}`} onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
      <button type="button" className={`${styles.carouselArrow} ${styles.next}`} disabled={activeIndex === slides.length - 1}
        aria-label={`Próximo: ${label}`} onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
    </div>
  );
}

export default function FeedbackPage() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [failedVideo, setFailedVideo] = useState<string | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);
  const messageButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const lastMessage = useRef(0);

  function trackContact() {
    const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
    analytics.gtag?.("event", "whatsapp_click", { page: "feedback", placement: "footer" });
  }

  return (
    <main className={`${bio.page} ${styles.page}`}>
      <div className={styles.container}>
        <header className={styles.header}>
          <Link href="/linkbio" className={`${bio.header} ${styles.brand}`} aria-label="Renova Clinic: voltar ao início">
            <RenovaLogo className={bio.metalLogo} />
          </Link>
          <h1 className={styles.srOnly}>Depoimentos</h1>
        </header>

        <section id="videos" className={styles.section} aria-labelledby="video-title">
          <h2 id="video-title" className={styles.srOnly}>Vídeos</h2>
          <Carousel label="Vídeos das clientes" video onNavigate={() => setActiveVideo(null)}>
            {videos.map((id, index) => (
              <article className={styles.videoCard} key={id}>
                <div className={styles.videoFrame}>
                  {activeVideo === id && failedVideo !== id ? (
                    <video key={id} src={`/media/depoimentos/${id}.mp4`} poster={`/images/feedback/${id}.webp`}
                      controls playsInline autoPlay preload="none" aria-label={`Depoimento em vídeo ${index + 1}`}
                      onError={() => setFailedVideo(id)}>
                      Seu navegador não conseguiu reproduzir o vídeo.
                    </video>
                  ) : (
                    <button type="button" className={styles.videoPreview} aria-label={`Reproduzir depoimento ${index + 1}`}
                      onClick={() => { setFailedVideo(null); setActiveVideo(id); }}>
                      <Image src={`/images/feedback/${id}.webp`} alt="" fill
                        sizes="(max-width: 560px) 216px, 244px" />
                      <span className={styles.playButton}><Play aria-hidden="true" fill="currentColor" /></span>
                    </button>
                  )}
                </div>
                {failedVideo === id && <p className={styles.videoError} role="status">Não foi possível carregar o vídeo. <a href={`https://www.instagram.com/reel/${id}/`} target="_blank" rel="noopener noreferrer">Abrir publicação original</a></p>}
              </article>
            ))}
          </Carousel>
        </section>

        <section id="mensagens" className={styles.section} aria-labelledby="message-title">
          <h2 id="message-title" className={styles.srOnly}>Mensagens</h2>
          <p className={styles.amplifyHint}>Toque para ampliar.</p>
          <Dialog.Root open={selectedMessage !== null} onOpenChange={(open) => { if (!open) setSelectedMessage(null); }}>
            <Carousel label="Mensagens das clientes" onNavigate={() => setActiveVideo(null)}>
              {messages.map((src, index) => (
                  <button key={src} ref={(node) => { messageButtons.current[index] = node; }} type="button" className={styles.messageCard}
                    onClick={() => { lastMessage.current = index; setActiveVideo(null); setSelectedMessage(index); }}
                    aria-haspopup="dialog" aria-label={`Ampliar mensagem ${index + 1}`}>
                    <span className={styles.messageImage}><Image src={src} alt={`Mensagem de uma cliente da Renova, ${index + 1}`} fill
                      sizes="(max-width: 560px) 220px, 250px" /></span>
                  </button>
              ))}
            </Carousel>
            <Dialog.Portal>
              <Dialog.Overlay className={styles.overlay} />
              <Dialog.Content className={styles.messageDialog} onCloseAutoFocus={(event) => {
                event.preventDefault();
                messageButtons.current[lastMessage.current]?.focus();
              }}>
                <Dialog.Title className={styles.dialogTitle}>Mensagem de uma cliente</Dialog.Title>
                <Dialog.Description className={styles.dialogDescription}>Depoimento compartilhado com a Renova Clinic.</Dialog.Description>
                {selectedMessage !== null && <Image src={messages[selectedMessage]} alt={`Mensagem ${selectedMessage + 1} ampliada`}
                  width={1200} height={1000} sizes="(max-width: 760px) 90vw, 700px" className={styles.enlargedImage} />}
                <Dialog.Close className={styles.closeButton} aria-label="Fechar mensagem"><X aria-hidden="true" /></Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </section>

        <section id="avaliacoes" className={styles.section} aria-labelledby="review-title">
          <div className={styles.sectionHeading}>
            <h2 id="review-title">No Google</h2>
            <p>Avaliações de quem escolheu a Renova.</p>
          </div>
          <div className={styles.reviewGrid}>
            {reviews.map((review) => (
              <article key={review.author} className={styles.reviewCard}>
                <div className={styles.stars} role="img" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }, (_, i) => <Star key={i} fill="currentColor" aria-hidden="true" />)}
                </div>
                <blockquote>{review.text}</blockquote>
                <div className={styles.reviewAuthor}>
                  <span className={styles.initials} aria-hidden="true">{review.initials}</span>
                  <div><h3>{review.author}</h3><p>Avaliação no Google</p></div>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.centered}>
            <a href="https://g.page/r/CRg1mj-whZ0pEBM" target="_blank" rel="noopener noreferrer" className={bio.outlineButton}>
              Ver avaliações<span className={`${bio.brandIcon} ${bio.google}`} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className={styles.contact} aria-labelledby="contact-title">
          <h2 id="contact-title">Seu momento de cuidado</h2>
          <p>Converse com a gente e agende sua avaliação.</p>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={bio.primaryButton} onClick={trackContact}>Agendar minha avaliação</a>
        </section>
        <footer className={styles.footer}>
          <nav className={bio.socialLinks} aria-label="Redes sociais e localização">
            <a href="https://instagram.com/renova.clinicb" target="_blank" rel="noopener noreferrer"><span className={`${bio.brandIcon} ${bio.instagram}`} aria-hidden="true" />Instagram</a>
            <a href="https://maps.app.goo.gl/RknWxf9cmr4a1E8D7" target="_blank" rel="noopener noreferrer"><MapPinPen aria-hidden="true" />Localização</a>
          </nav>
            <p className={bio.copyright}>© {new Date().getFullYear()} Renova Clinic</p>
        </footer>
      </div>
    </main>
  );
}
