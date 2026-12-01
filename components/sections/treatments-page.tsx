"use client";

import { useRef } from "react";
import { ClinicReel } from "@/components/brand/clinic-reel";
import { FocusCarousel } from "@/components/brand/focus-carousel";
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
  const localizedMedia = useRef<HTMLDivElement>(null);
  const weightMedia = useRef<HTMLDivElement>(null);
  return (
    <TreatmentShell>
      <h1 className="sr-only">Tratamentos corporais da Renova Clinic</h1>
      <section className={styles.evaluationIntro} aria-label="Antes de escolher um tratamento">
        <h2 className={styles.evaluationHeading}>Antes de escolher seu tratamento,<br /> comece pela avaliação.</h2>
        <ClinicReel id="DUmOOliCTKi" title="3 motivos para não pular a avaliação" autoPlay />
      </section>

      <section className={styles.treatmentGrid} aria-label="Principais tratamentos corporais">
        <article className={`${styles.treatmentCard} ${styles.featuredCard}`}>
          <div className={styles.cardBody}>
            <h2>Gordura localizada</h2>
            <p>Criolipólise: conheça o tratamento, os registros de atendimentos e a avaliação individual.</p>
          </div>
          <div ref={localizedMedia} className={styles.cardMedia}>
            <FocusCarousel label="Gordura localizada" video width="min(280px, 72vw)"
              onNavigate={() => localizedMedia.current?.querySelectorAll("video").forEach(video => video.pause())}>
              <ClinicReel id="DUtrfUUkt66" title="Gordura localizada" />
              <ClinicReel id="DUbpua_kkIN" title="Gordura localizada: conheça o tratamento" />
              <ClinicReel id="DRxRBFMgN4J" title="Como é a aplicação da criolipólise" />
            </FocusCarousel>
          </div>
          <div className={styles.cardBody}>
            <Link href="/" className={styles.cardAction}>Conhecer a criolipólise</Link>
          </div>
        </article>
        {highlights.map(({ title, icon: Icon, text, topic, placement, premium }) => (
          <article className={`${styles.treatmentCard} ${premium ? styles.premiumCard : ""}`} key={title}>
            <div className={styles.cardBody}>
              <span className={styles.categoryIcon}><Icon aria-hidden="true" strokeWidth={1.3} /></span>
              <h2>{title}</h2>
              <p>{premium ? "5 motivos para escolher a crio harmonização." : text}</p>
              {!premium && <div ref={weightMedia} className={styles.weightMedia}>
                <FocusCarousel label="Perda de peso" video width="min(280px, 72vw)"
                  onNavigate={() => weightMedia.current?.querySelectorAll("video").forEach(video => video.pause())}>
                  <ClinicReel id="DWMIeZJANoA" title="S.O.S Emagrece" />
                  <ClinicReel id="DeQGB7sp7Xf" title="S.O.S Emagrece: conheça o programa" />
                  <ClinicReel id="Df5rCrYprkA" title="Afina em 30 dias" />
                </FocusCarousel>
              </div>}
              {premium && <div className={styles.premiumMedia}><ClinicReel id="DToR7VRCTLD" title="5 motivos para escolher a crio harmonização" /></div>}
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
