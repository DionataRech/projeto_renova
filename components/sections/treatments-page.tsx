"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Sparkles, Waves } from "lucide-react";
import { TreatmentShell, TreatmentContact } from "@/components/brand/treatment-shell";
import styles from "@/components/brand/treatments.module.css";

const categories = [
  { title: "Facial", icon: Sparkles, text: "Conheça as opções de cuidado facial e consulte a indicação para você.", topic: "tratamentos faciais" },
  { title: "Drenagem", icon: Waves, text: "Converse com a equipe sobre as sessões de drenagem e a avaliação individual.", topic: "drenagem" },
  { title: "Corporais", icon: Heart, text: "Afina em 30, SOS Emagrece e 3S Body Harmony. Consulte os protocolos com a equipe.", topic: "protocolos corporais: Afina em 30, SOS Emagrece e 3S Body Harmony" },
];

export function TreatmentsPage() {
  return (
    <TreatmentShell>
      <div className={styles.intro}>
        <h1>Tratamentos</h1>
        <p>Conheça as opções e converse com a Renova.</p>
      </div>

      <section className={styles.treatmentGrid} aria-label="Tratamentos da Renova">
        <Link href="/" className={`${styles.treatmentCard} ${styles.featuredCard}`}>
          <div className={styles.featuredImage}>
            <Image src="/images/linkbio/tratamentos.webp" alt="Equipamento de estética, imagem ilustrativa" fill priority
              sizes="(max-width: 680px) 92vw, 500px" />
          </div>
          <div className={styles.cardBody}>
            <h2>Criolipólise</h2>
            <p>Conheça o tratamento para gordura localizada, os registros de atendimentos e a avaliação individual.</p>
            <span className={styles.cardAction}>Conhecer o tratamento</span>
          </div>
        </Link>
        {categories.map(({ title, icon: Icon, text, topic }) => (
          <article className={styles.treatmentCard} key={title}>
            <div className={styles.cardBody}>
              <span className={styles.categoryIcon}><Icon aria-hidden="true" strokeWidth={1.3} /></span>
              <h2>{title}</h2>
              <p>{text}</p>
              <TreatmentContact treatment={topic} placement={`central_${title.toLowerCase()}`} outline>Consultar opções</TreatmentContact>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.support} aria-labelledby="evaluation-title">
        <h2 id="evaluation-title">Avaliação</h2>
        <p>A escolha do tratamento começa com uma conversa sobre seus objetivos.</p>
        <TreatmentContact placement="central_avaliacao">Agendar avaliação</TreatmentContact>
      </section>
    </TreatmentShell>
  );
}
