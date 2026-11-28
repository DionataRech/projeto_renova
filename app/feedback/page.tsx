"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPinPen, Play, Star, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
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

export default function FeedbackPage() {
  const [showAll, setShowAll] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [failedVideo, setFailedVideo] = useState<string | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const messageButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const lastMessage = useRef(0);

  function trackContact() {
    const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
    analytics.gtag?.("event", "whatsapp_click", { page: "feedback", placement: "footer" });
  }

  return (
    <main className={`${bio.page} ${styles.page}`}>
      <div className={styles.container}>
        <Link href="/linkbio" className={styles.backLink}>Voltar ao início</Link>
        <header className={styles.header}>
          <div className={`${bio.header} ${styles.brand}`}>
            <Image src="/images/logotipo.jpeg" alt="Renova Clinic" width={1024} height={423}
              priority sizes="(max-width: 680px) 87vw, 555px" className={bio.logo} />
          </div>
          <h1>Depoimentos</h1>
          <p>O que nossas clientes contam sobre a Renova.</p>
          <nav className={styles.sectionNav} aria-label="Depoimentos por formato">
            <a href="#videos">Vídeos</a><a href="#mensagens">Mensagens</a><a href="#avaliacoes">Google</a>
          </nav>
        </header>

        <section id="videos" className={styles.section} aria-labelledby="video-title">
          <div className={styles.sectionHeading}>
            <h2 id="video-title">Em vídeo</h2>
            <p>Histórias contadas por quem já esteve aqui.</p>
          </div>
          <div className={styles.videoGrid}>
            {(showAll ? videos : videos.slice(0, 3)).map((id, index) => (
              <article className={styles.videoCard} key={id}>
                <div className={styles.videoFrame}>
                  {activeVideo === id && failedVideo !== id ? (
                    <video key={id} src={`/media/depoimentos/${id}.mp4`} poster={`/images/feedback/${id}.webp`}
                      controls playsInline autoPlay preload="none" aria-label={`Depoimento em vídeo ${index + 1}`}
                      onError={() => setFailedVideo(id)}>
                      Seu navegador não conseguiu reproduzir o vídeo. Abra o depoimento no Instagram pelo link abaixo.
                    </video>
                  ) : (
                    <button type="button" className={styles.videoPreview} aria-label={`Reproduzir depoimento ${index + 1}`}
                      onClick={() => { setFailedVideo(null); setActiveVideo(id); }}>
                      <Image src={`/images/feedback/${id}.webp`} alt="" fill
                        sizes="(max-width: 560px) 88vw, (max-width: 850px) 45vw, 320px" />
                      <span className={styles.playButton}><Play aria-hidden="true" fill="currentColor" /></span>
                      <span className={styles.watchLabel}>Assistir depoimento</span>
                    </button>
                  )}
                </div>
                {failedVideo === id && <p className={styles.videoError} role="status">Não foi possível carregar. Você também pode assistir no Instagram.</p>}
                <a href={`https://www.instagram.com/reel/${id}/`} target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                  <span className={`${bio.brandIcon} ${bio.instagram}`} aria-hidden="true" />Ver no Instagram
                </a>
              </article>
            ))}
          </div>
          <div className={styles.centered}>
            <button className={bio.outlineButton} type="button" aria-expanded={showAll}
              onClick={() => { setShowAll(!showAll); if (showAll && activeVideo && videos.indexOf(activeVideo) > 2) setActiveVideo(null); }}>
              {showAll ? "Mostrar menos" : "Ver mais vídeos"}
            </button>
          </div>
        </section>

        <section id="mensagens" className={styles.section} aria-labelledby="message-title">
          <div className={styles.sectionHeading}>
            <h2 id="message-title">Mensagens</h2>
            <p>Carinho que chega depois do atendimento. Toque para ampliar.</p>
          </div>
          <Dialog.Root open={selectedMessage !== null} onOpenChange={(open) => { if (!open) setSelectedMessage(null); }}>
            <div className={styles.messageGallery} ref={gallery} tabIndex={0} role="region" aria-label="Mensagens das clientes">
              {messages.map((src, index) => (
                  <button key={src} ref={(node) => { messageButtons.current[index] = node; }} type="button" className={styles.messageCard}
                    onClick={() => { lastMessage.current = index; setActiveVideo(null); setSelectedMessage(index); }}
                    aria-haspopup="dialog" aria-label={`Ampliar mensagem ${index + 1}`}>
                    <span className={styles.messageImage}><Image src={src} alt={`Mensagem de uma cliente da Renova, ${index + 1}`} fill
                      sizes="(max-width: 560px) 80vw, (max-width: 850px) 40vw, 310px" /></span>
                    <span className={styles.enlargeLabel}>Ampliar mensagem</span>
                  </button>
              ))}
            </div>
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
          <div className={styles.galleryControls}>
            <button type="button" onClick={() => gallery.current?.scrollBy({ left: -gallery.current.clientWidth * .85, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Anterior</button>
            <button type="button" onClick={() => gallery.current?.scrollBy({ left: gallery.current.clientWidth * .85, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Próxima</button>
          </div>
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
          <Link href="/linkbio" className={styles.backLink}>Voltar ao início</Link>
          <p className={bio.copyright}>© {new Date().getFullYear()} Renova Clinic</p>
        </footer>
      </div>
    </main>
  );
}
