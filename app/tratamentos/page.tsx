import type { Metadata } from "next";
import { TreatmentsPage } from "@/components/sections/treatments-page";

export const metadata: Metadata = {
  title: "Tratamentos | Renova Clinic",
  description: "Conheça os tratamentos corporais da Renova Clinic: criolipólise para gordura localizada, Afina em 30, S.O.S Emagrece, crio harmonização, drenagem e outros cuidados.",
  alternates: { canonical: "https://renovaclinicb.com.br/tratamentos" },
  openGraph: { title: "Tratamentos | Renova Clinic", description: "Nosso foco é o cuidado corporal. Conheça os tratamentos da Renova Clinic.", url: "https://renovaclinicb.com.br/tratamentos", type: "website" },
};

export default TreatmentsPage;
