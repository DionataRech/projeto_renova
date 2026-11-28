"use client";

import Image from "next/image";
import Link from "next/link";
import { Gem, Heart, Waves, Activity, Zap, Sparkles, Droplets } from "lucide-react";
import { TreatmentShell, TreatmentContact } from "@/components/brand/treatment-shell";
import styles from "@/components/brand/treatments.module.css";

const highlights = [
  { title: "Perda de peso", icon: Heart, text: "Afina em 30 e S.O.S Emagrece. Conheça nossos programas e converse sobre seus objetivos.", topic: "perda de peso: Afina em 30 e S.O.S Emagrece", placement: "perda_de_peso" },
  { title: "Crio harmonização", icon: Gem, text: "Uma proposta premium de cuidado corporal, com planejamento individual.", topic: "crio harmonização", placement: "crio_harmonizacao", premium: true },
];

const procedures = [
  { title: "Drenagem", icon: Waves, text: "Sessões de drenagem corporal.", topic: "drenagem corporal", placement: "drenagem" },
  { title: "3S", icon: Zap, text: "Eletroestimulação muscular para o cuidado corporal.", topic: "3S com eletroestimulação muscular", placement: "3s" },
  { title: "Pump de bumbum", icon: Sparkles, text: "Cuidado direcionado à região dos glúteos.", topic: "pump de bumbum", placement: "pump" },
  { title: "Enzimas", icon: Droplets, text: "Aplicações de enzimas, mediante avaliação.", topic: "aplicações de enzimas", placement: "enzimas" },
  { title: "Plataforma vibratória", icon: Activity, text: "Conheça as sessões com a plataforma.", topic: "plataforma vibratória", placement: "plataforma" },
];

export function TreatmentsPage() {
  return (
    <TreatmentShell>
      <div className={styles.intro}>
        <h1>Tratamentos</h1>
        <p>Nosso foco é o cuidado corporal.</p>
      </div>

      <section className={styles.treatmentGrid} aria-label="Principais tratamentos corporais">
        <Link href="/" className={`${styles.treatmentCard} ${styles.featuredCard}`}>
          <div className={styles.featuredImage}>
            <Image src="/images/linkbio/tratamentos.webp" alt="Equipamento de estética, imagem ilustrativa" fill priority
              sizes="(max-width: 680px) 92vw, 500px" />
          </div>
          <div className={styles.cardBody}>
            <h2>Gordura localizada</h2>
            <p>Criolipólise: conheça o tratamento, os registros de atendimentos e a avaliação individual.</p>
            <span className={styles.cardAction}>Conhecer a criolipólise</span>
          </div>
        </Link>
        {highlights.map(({ title, icon: Icon, text, topic, placement, premium }) => (
          <article className={`${styles.treatmentCard} ${premium ? styles.premiumCard : ""}`} key={title}>
            <div className={styles.cardBody}>
              <span className={styles.categoryIcon}><Icon aria-hidden="true" strokeWidth={1.3} /></span>
              <h2>{title}</h2>
              <p>{text}</p>
              <TreatmentContact treatment={topic} placement={`central_${placement}`} outline>Saiba mais</TreatmentContact>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.proceduresSection} aria-label="Outros procedimentos corporais">
        <div className={styles.proceduresGrid}>
          {procedures.map(({ title, icon: Icon, text, topic, placement }) => (
            <article className={styles.treatmentCard} key={title}>
              <div className={styles.cardBody}>
                <span className={styles.categoryIcon}><Icon aria-hidden="true" strokeWidth={1.3} /></span>
                <h2>{title}</h2>
                <p>{text}</p>
                <TreatmentContact treatment={topic} placement={`central_${placement}`} outline>Saiba mais</TreatmentContact>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.facialNote}>
          <span>Também temos cuidados faciais.</span>
          <TreatmentContact treatment="cuidados faciais" placement="central_facial" outline>Consultar opções</TreatmentContact>
        </div>
      </section>

      <section className={styles.support} aria-labelledby="evaluation-title">
        <h2 id="evaluation-title">Avaliação</h2>
        <p>Converse com a equipe sobre seus objetivos e conheça as opções para você.</p>
        <TreatmentContact placement="central_avaliacao">Agendar avaliação</TreatmentContact>
      </section>
    </TreatmentShell>
  );
}
