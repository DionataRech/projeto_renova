"use client";

import { ClinicReel } from "@/components/brand/clinic-reel";
import { FocusCarousel } from "@/components/brand/focus-carousel";
import Link from "next/link";
import { Gem, Heart, Waves, Activity, Zap, Sparkles, Droplets } from "lucide-react";
import { TreatmentShell, TreatmentContact } from "@/components/brand/treatment-shell";
import styles from "@/components/brand/treatments.module.css";

const protocols = [
  { title: "Criolipólise", icon: Sparkles, headline: "Elimine a gordura chata que é incapaz de sair mesmo fazendo dieta e academia.", text: "Conheça nossa abordagem para gordura localizada e veja os registros de antes e depois.", topic: "criolipólise para gordura localizada", placement: "criolipolise", action: "Quero conhecer a criolipólise", media: [{ id: "DUtrfUUkt66", title: "Criolipólise: gordura localizada" }, { id: "DUbpua_kkIN", title: "Criolipólise: conheça o tratamento" }] },
  { title: "Afina em 30 dias", icon: Heart, headline: "Protocolo curto com resultados rápidos para perda de peso.", text: "Um programa de curta duração para quem quer começar uma rotina de cuidado com foco no emagrecimento.", topic: "Afina em 30 dias", placement: "afina", action: "Quero conhecer o Afina", media: [{ id: "Df5rCrYprkA", title: "Afina em 30 dias" }] },
  { title: "S.O.S Emagrece", icon: Heart, headline: "Protocolo de emagrecimento completo com acompanhamento semanal.", text: "Um programa completo, com acompanhamento semanal para apoiar seu processo e seus objetivos.", topic: "S.O.S Emagrece", placement: "sos", action: "Quero conhecer o S.O.S", media: [{ id: "DWMIeZJANoA", title: "S.O.S Emagrece" }, { id: "DeQGB7sp7Xf", title: "S.O.S Emagrece: conheça o programa" }] },
  { title: "Crio harmonização", icon: Gem, headline: "Protocolo completo: trata a gordura, flacidez, diástase, peso e desintoxica.", text: "Nossa proposta premium reúne cuidados para gordura localizada e firmeza, com um plano definido na avaliação.", topic: "crio harmonização", placement: "crio_harmonizacao", action: "Quero conhecer a crio harmonização", premium: true, media: [{ id: "DToR7VRCTLD", title: "5 motivos para escolher a crio harmonização" }] },
  { title: "Diástase PH", icon: Activity, headline: "Seu abdômen merece um cuidado pensado para você.", text: "Acompanhe as cinco etapas deste atendimento e conheça o protocolo na avaliação.", topic: "Diástase PH", placement: "diastase_ph", action: "Quero conhecer a Diástase PH", media: [
    { id: "Dak9UbeRH97", title: "Diástase PH: parte 1", part: 1 },
    { id: "DaqddlFtkyx", title: "Diástase PH: parte 2", part: 2 },
    { id: "DcMoQqMvvyo", title: "Diástase PH: parte 3", part: 3 },
    { id: "DcjYY3ph0Zj", title: "Diástase PH: parte 4", part: 4 },
    { id: "DdKBpYRNoNs", title: "Diástase PH: parte 5", part: 5 },
  ] },
  { title: "Drenagem 3 MH", icon: Waves, headline: "Vamos desintoxicar e de quebra eliminar até 3 kg em uma única sessão?", text: "Veja como é uma sessão da nossa drenagem corporal e converse com a equipe sobre o cuidado indicado para você.", topic: "Drenagem 3 MH", placement: "drenagem", action: "Quero conhecer a drenagem", media: [{ id: "C8XxVJLSY27", title: "Drenagem 3 MH: conheça a sessão" }] },
];

const procedures = [
  { title: "3S", icon: Zap, text: "Eletroestimulação muscular para o cuidado corporal.", topic: "3S com eletroestimulação muscular", placement: "3s" },
  { title: "Pump de bumbum", icon: Sparkles, text: "Cuidado direcionado à região dos glúteos.", topic: "pump de bumbum", placement: "pump" },
  { title: "Enzimas", icon: Droplets, text: "Aplicações de enzimas, mediante avaliação.", topic: "aplicações de enzimas", placement: "enzimas" },
  { title: "Plataforma vibratória", icon: Activity, text: "Conheça as sessões com a plataforma.", topic: "plataforma vibratória", placement: "plataforma" },
];

export function TreatmentsPage() {
  return (
    <TreatmentShell>
      <h1 className="sr-only">Tratamentos corporais da Renova Clinic</h1>
      <section className={styles.evaluationIntro} aria-label="Antes de escolher um tratamento">
        <h2 className={styles.evaluationHeading}>Antes de escolher seu tratamento,<br /> comece pela avaliação.</h2>
        <ClinicReel id="DUmOOliCTKi" title="3 motivos para não pular a avaliação" autoPlay />
      </section>

      <section className={styles.protocolGrid} aria-label="Protocolos da Renova">
        {protocols.map(({ title, icon: Icon, headline, text, topic, placement, action, premium, media }) => (
          <article className={`${styles.treatmentCard} ${premium ? styles.premiumCard : ""}`} key={title}>
            <div className={styles.cardBody}>
              <span className={styles.categoryIcon}><Icon aria-hidden="true" strokeWidth={1.3} /></span>
              <h2>{title}</h2>
              <p className={styles.protocolHeadline}>{headline}</p>
              {placement === "diastase_ph" && <p>{text}</p>}
            </div>
            <div className={styles.cardMedia}>
              {media.length > 1 ? <FocusCarousel label={title} video width="min(280px, 72vw)">
                {media.map(reel => <ClinicReel key={reel.id} {...reel} />)}
              </FocusCarousel> : <ClinicReel {...media[0]} />}
            </div>
            <div className={styles.protocolActions}>
              <TreatmentContact treatment={topic} placement={`central_${placement}`} outline>{action}</TreatmentContact>
              {placement === "criolipolise" && <Link href="/" className={styles.detailLink}>Ver detalhes e resultados</Link>}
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
