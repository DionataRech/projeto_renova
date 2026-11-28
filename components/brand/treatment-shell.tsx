"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { MapPinPen } from "lucide-react";
import { RenovaLogo } from "./renova-logo";
import { clinicFont } from "@/lib/clinic-font";
import bio from "@/app/linkbio/page.module.css";
import styles from "./treatments.module.css";

export function TreatmentShell({ children }: { children: ReactNode }) {
  return (
    <main className={`${clinicFont.variable} ${bio.page} ${styles.page}`}>
      <div className={styles.container}>
        <header className={styles.header}>
          <Link href="/linkbio" className={`${bio.header} ${styles.brand}`} aria-label="Renova Clinic: voltar ao início">
            <RenovaLogo className={bio.metalLogo} />
          </Link>
        </header>
        {children}
        <footer className={styles.footer}>
          <nav className={styles.footerNav} aria-label="Navegação da clínica">
            <Link href="/tratamentos">Tratamentos</Link>
            <Link href="/feedback">Depoimentos</Link>
          </nav>
          <nav className={bio.socialLinks} aria-label="Redes sociais e localização">
            <a href="https://instagram.com/renova.clinicb" target="_blank" rel="noopener noreferrer">
              <span className={`${bio.brandIcon} ${bio.instagram}`} aria-hidden="true" />Instagram
            </a>
            <a href="https://maps.app.goo.gl/RknWxf9cmr4a1E8D7" target="_blank" rel="noopener noreferrer">
              <MapPinPen aria-hidden="true" />Localização
            </a>
          </nav>
          <p className={bio.copyright}>© {new Date().getFullYear()} Renova Clinic</p>
        </footer>
      </div>
    </main>
  );
}

export function TreatmentContact({ treatment, placement, children, outline = false, conversion = false }: {
  treatment?: string;
  placement: string;
  children: ReactNode;
  outline?: boolean;
  conversion?: boolean;
}) {
  const text = treatment
    ? `Olá! Vi a página da Renova e gostaria de saber mais sobre ${treatment}.`
    : "Olá! Vi os tratamentos da Renova e gostaria de agendar uma avaliação.";

  return (
    <a href={`https://api.whatsapp.com/send/?phone=555196490632&text=${encodeURIComponent(text)}`}
      target="_blank" rel="noopener noreferrer" className={outline ? styles.cardContact : bio.primaryButton}
      onClick={() => {
        window.gtag?.("event", "whatsapp_click", { page: window.location.pathname, placement, treatment: treatment || "avaliação" });
        if (conversion) window.gtag?.("event", "conversion", {
          send_to: "AW-17761658020/oDfyCPSVnoAcEKTJtZVC", value: 1.0, currency: "BRL",
        });
      }}>
      {children}
    </a>
  );
}
