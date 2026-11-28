"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Snowflake, UserRoundCheck } from "lucide-react";
import { TreatmentShell, TreatmentContact } from "@/components/brand/treatment-shell";
import { FocusCarousel } from "@/components/brand/focus-carousel";
import styles from "@/components/brand/treatments.module.css";

const results = [
  ["2", "1"], ["3", "4"], ["6", "7"], ["9", "8"], ["10", "11"], ["12", "13"],
];
const care = [
  { title: "Avaliação", icon: UserRoundCheck, text: "Uma conversa para conhecer seus objetivos e avaliar a indicação." },
  { title: "Protocolo", icon: Snowflake, text: "Planejamento individual, respeitando cada corpo e cada fase." },
  { title: "Acompanhamento", icon: Heart, text: "Orientação profissional e atenção durante o seu cuidado." },
];

export function CryolipolysisPage() {
  return (
    <TreatmentShell>
      <Link href="/tratamentos" className={styles.contextLink}>Tratamentos</Link>
      <section className={styles.hero} aria-labelledby="crio-title">
        <div className={styles.heroCopy}>
          <h1 id="crio-title">Criolipólise</h1>
          <p>Cuidado para gordura localizada, com avaliação individual e acompanhamento.</p>
          <TreatmentContact treatment="criolipólise" placement="hero">Agendar avaliação</TreatmentContact>
        </div>
        <div className={styles.portrait}>
          <Image src="/images/linkbio/talia.webp" alt="Talia Mendes, da Renova Clinic" fill priority
            sizes="(max-width: 680px) 42vw, 420px" />
        </div>
      </section>

      <section className={`${styles.section} ${styles.explanation}`} aria-labelledby="how-title">
        <div>
          <h2 id="how-title">Como funciona</h2>
          <p>A criolipólise é um tratamento estético não invasivo para gordura localizada. A indicação e o protocolo são definidos em uma avaliação individual.</p>
          <p>Na Renova, o planejamento considera seu corpo, seus objetivos e o acompanhamento profissional.</p>
          <ul className={styles.detailsList}>
            <li>Avaliação individual</li><li>Protocolo personalizado</li><li>Acompanhamento</li>
          </ul>
        </div>
        <div className={styles.equipment}>
          <Image src="/images/crio.webp" alt="Equipamento de criolipólise" fill sizes="(max-width: 680px) 92vw, 460px" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="results-title">
        <div className={styles.sectionHeader}>
          <h2 id="results-title">Resultados</h2>
          <p>Registros de atendimentos da Renova.</p>
        </div>
        <FocusCarousel label="Resultados de criolipólise" width="min(360px, 82vw)">
          {results.map(([before, after], index) => (
            <article key={before} className={styles.resultCard} aria-label={`Comparação ${index + 1}`}>
              <figure><div className={styles.resultImage}><Image src={`/images/${before}.webp`} alt={`Antes do tratamento, registro ${index + 1}`} fill sizes="180px" /></div><figcaption>Antes</figcaption></figure>
              <figure><div className={styles.resultImage}><Image src={`/images/${after}.webp`} alt={`Depois do tratamento, registro ${index + 1}`} fill sizes="180px" /></div><figcaption>Depois</figcaption></figure>
            </article>
          ))}
        </FocusCarousel>
        <p className={styles.resultNote}>Os resultados variam de acordo com cada organismo e indicação profissional.</p>
      </section>

      <section className={styles.section} aria-labelledby="care-title">
        <h2 id="care-title">Seu atendimento</h2>
        <div className={styles.careGrid}>
          {care.map(({ title, icon: Icon, text }) => (
            <article key={title}><Icon aria-hidden="true" strokeWidth={1.4} /><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <Link href="/feedback" className={styles.feedbackCard}>
        <div className={styles.feedbackPhoto}><Image src="/images/linkbio/depoimentos.webp" alt="" fill sizes="(max-width: 680px) 110px, 180px" /></div>
        <div><h2>Depoimentos</h2><p>Veja o que nossas clientes contam sobre a Renova.</p></div>
      </Link>

      <section className={styles.support} aria-labelledby="evaluation-title">
        <h2 id="evaluation-title">Avaliação</h2>
        <p>Converse com a gente para entender se a criolipólise é indicada para o seu caso.</p>
        <TreatmentContact treatment="criolipólise" placement="final" conversion>Agendar minha avaliação</TreatmentContact>
      </section>
    </TreatmentShell>
  );
}
