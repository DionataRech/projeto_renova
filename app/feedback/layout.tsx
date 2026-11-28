import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";

const editorial = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-linkbio-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Depoimentos | Renova Clinic",
  description: "Assista aos depoimentos de nossas clientes, leia suas mensagens e confira as avaliações da Renova Clinic no Google.",
  alternates: { canonical: "https://renovaclinicb.com.br/feedback" },
  openGraph: {
    title: "Depoimentos | Renova Clinic",
    description: "O que nossas clientes contam sobre a Renova.",
    url: "https://renovaclinicb.com.br/feedback",
    type: "website",
    images: [{ url: "/images/logotipo.jpeg", width: 1024, height: 423, alt: "Renova Clinic" }],
  },
};

export default function FeedbackLayout({ children }: { children: React.ReactNode }) {
  return <div className={editorial.variable}>{children}</div>;
}
