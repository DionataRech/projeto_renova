"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPinPen, Play } from "lucide-react";
import styles from "./page.module.css";

const whatsapp = "https://api.whatsapp.com/send/?phone=555196490632&text=" +
  encodeURIComponent("Olá! Vim pelo link da bio da Renova e gostaria de agendar uma avaliação.");
const maps = "https://maps.app.goo.gl/RknWxf9cmr4a1E8D7";
const google = "https://g.page/r/CRg1mj-whZ0pEBM";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={styles.whatsappIcon}>
      <path d="M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.46 0 .1 5.36.1 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.95 11.95 0 0 0 5.79 1.48h.01c6.58 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.48-8.41ZM12.06 21.82a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.9 9.88Zm5.43-7.4c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.94 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.78-1.48-1.75-1.65-2.05-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.12-.28-.2-.58-.35Z" />
    </svg>
  );
}

function BrandIcon({ brand }: { brand: "instagram" | "google" }) {
  return <span aria-hidden="true" className={`${styles.brandIcon} ${styles[brand]}`} />;
}

function trackWhatsApp(placement: "hero" | "footer") {
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
  analytics.gtag?.("event", "whatsapp_click", { page: "linkbio", placement });
}

export default function LinkBioPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <Image src="/images/logotipo.jpeg" alt="Renova Clinic" width={1024} height={423}
            priority sizes="(max-width: 480px) 220px, 280px" className={styles.logo} />
          <p>Campo Bom <span aria-hidden="true">·</span> Santo Antônio da Patrulha</p>
        </header>

        <section className={styles.hero} aria-labelledby="welcome-title">
          <div className={styles.heroCopy}>
            <h1 id="welcome-title">Seu cuidado, com a essência Renova.</h1>
            <p>Estética personalizada e acolhimento em cada etapa.</p>
            <span className={styles.goldDetail} aria-hidden="true" />
          </div>
          <div className={styles.portrait}>
            <Image src="/images/linkbio/talia.webp" alt="Talia Mendes, da Renova Clinic" fill priority
              sizes="(max-width: 680px) 44vw, 290px" />
          </div>
        </section>

        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={styles.primaryButton}
          onClick={() => trackWhatsApp("hero")}>
          <WhatsAppIcon /><span>Agendar minha avaliação</span>
        </a>

        <nav aria-labelledby="explore-title" className={styles.explore}>
          <h2 id="explore-title" className={styles.sectionTitle}>Conheça a Renova</h2>
          <Link href="/" className={styles.card}>
            <span className={styles.thumbnail}>
              <Image src="/images/linkbio/tratamentos.webp" alt="" fill sizes="(max-width: 680px) 32vw, 200px" />
            </span>
            <span className={styles.cardCopy}>
              <span className={styles.cardTitle}>Tratamentos</span>
              <span className={styles.cardDescription}>Criolipólise, facial e cuidados corporais</span>
            </span>
          </Link>

          <div className={`${styles.card} ${styles.upcomingCard}`}>
            <span className={styles.thumbnail}>
              <Image src="/images/linkbio/clinica.webp" alt="" fill sizes="(max-width: 680px) 32vw, 200px" />
            </span>
            <span className={styles.cardCopy}>
              <span className={styles.cardTitle}>Nossa clínica</span>
              <span className={styles.cardDescription}>Nosso site completo, em breve</span>
            </span>
          </div>

          <Link href="/feedback" className={styles.card}>
            <span className={styles.thumbnail}>
              <Image src="/images/linkbio/depoimentos.webp" alt="" fill sizes="(max-width: 680px) 32vw, 200px" />
              <span className={styles.playIcon}><Play aria-hidden="true" fill="currentColor" /></span>
            </span>
            <span className={styles.cardCopy}>
              <span className={styles.cardTitle}>O que nossas clientes dizem</span>
              <span className={styles.cardDescription}>Veja os depoimentos</span>
            </span>
          </Link>
          <p className={styles.imageNote}>Imagens dos cartões ilustrativas.</p>
        </nav>

        <section className={styles.reviews} aria-labelledby="reviews-title">
          <h2 id="reviews-title">A confiança de quem já veio</h2>
          <p>Leia nossas avaliações no Google</p>
          <a href={google} target="_blank" rel="noopener noreferrer" className={styles.outlineButton}>
            Ver avaliações<BrandIcon brand="google" />
          </a>
        </section>

        <footer className={styles.footer}>
          <nav className={styles.socialLinks} aria-label="Redes sociais e localização">
            <a href="https://instagram.com/renova.clinicb" target="_blank" rel="noopener noreferrer">
              <BrandIcon brand="instagram" /><span>Instagram</span>
            </a>
            <a href={maps} target="_blank" rel="noopener noreferrer">
              <MapPinPen aria-hidden="true" /><span>Localização</span>
            </a>
          </nav>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={styles.contactButton}
            onClick={() => trackWhatsApp("footer")}>
            <WhatsAppIcon /><span>Conversar com a Renova</span>
          </a>
          <p className={styles.copyright}>© {new Date().getFullYear()} Renova Clinic</p>
        </footer>
      </div>
    </main>
  );
}
