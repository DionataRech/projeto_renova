import type { Metadata } from "next";
import { TreatmentsPage } from "@/components/sections/treatments-page";

export const metadata: Metadata = {
  title: "Tratamentos | Renova Clinic",
  description: "Conheça os tratamentos da Renova Clinic: criolipólise, cuidados faciais, drenagem e protocolos corporais. Consulte as opções e agende sua avaliação.",
  alternates: { canonical: "https://renovaclinicb.com.br/tratamentos" },
  openGraph: { title: "Tratamentos | Renova Clinic", description: "Conheça as opções e converse com a Renova.", url: "https://renovaclinicb.com.br/tratamentos", type: "website" },
};

export default TreatmentsPage;
