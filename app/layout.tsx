import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import Image from "next/image";
import { whatsappUrl } from "@/lib/whatsapp";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "../public/fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BR BAT Distribuição | Baterias para empresas e revendas",
  description: "Baterias para data centers, nobreaks, equipamentos, embarcações e veículos. Atendimento para empresas e revendas em todo o estado de São Paulo. Solicite uma cotação.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body className={inter.variable}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header />{children}<Footer />
    <a
      className="whatsapp-float"
      href={whatsappUrl("Olá! Gostaria de conversar com a equipe comercial da BR BAT.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a BR BAT pelo WhatsApp (abre em nova aba)"
      title="Fale conosco pelo WhatsApp"
    >
      <Image src="/images/whatsapp-official.svg" width={32} height={32} alt="" aria-hidden="true" />
    </a>
  </body></html>;
}
