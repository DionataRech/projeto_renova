import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";

const editorial = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-linkbio-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Renova Clinic | Conheça a Renova",
  description:
    "Conheça os cuidados da Renova Clinic, leia os depoimentos de nossas clientes e agende sua avaliação em Campo Bom ou Santo Antônio da Patrulha.",
  alternates: { canonical: "https://renovaclinicb.com.br/linkbio" },
  openGraph: {
    title: "Renova Clinic | Conheça a Renova",
    description: "Estética personalizada e acolhimento em cada etapa.",
    url: "https://renovaclinicb.com.br/linkbio",
    type: "website",
    images: [{ url: "/images/logotipo.jpeg", width: 1024, height: 423, alt: "Renova Clinic" }],
  },
};

export default function LinkBioLayout({ children }: { children: React.ReactNode }) {
  return <div className={editorial.variable}>{children}</div>;
}
