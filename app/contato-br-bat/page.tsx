import { SectionPage } from "@/components/section-page";
import { whatsappUrl } from "@/lib/whatsapp";
export const metadata = {title:"Contato | BR BAT"};
export default function Page() {
  return <SectionPage title="Fale com a BR BAT" description="Fale com o atendimento comercial sobre modelos, disponibilidade, entregas ou parcerias.">
    <div className="story"><section className="reading"><h2>Atendimento comercial</h2><p>Segunda a sexta, das 8h às 18h.</p><h3>WhatsApp</h3><a className="text-link" href={whatsappUrl("Olá! Gostaria de falar com a equipe BR BAT.")}>(11) 93298-8180 ↗</a><h3>E-mail</h3><a className="text-link" href="mailto:comercial@brbat.com.br">comercial@brbat.com.br</a></section>
    <section className="reading info-panel"><h2>Onde estamos</h2><p>Rua Conselheiro Cândido de Oliveira, 420<br/>Vila Anastácio · São Paulo, SP</p><a className="text-link" href="https://maps.app.goo.gl/A36sPuFMsaChDQ4n6">Abrir no mapa ↗</a></section></div>
    <section className="reading faq"><h2>Perguntas frequentes</h2><details><summary>Como solicitar um orçamento?</summary><p>Escolha os modelos no <a href="/produtos">catálogo</a>, revise as quantidades e abra a conversa com a equipe comercial.</p></details><details><summary>Quando recebo meu pedido?</summary><p>O prazo depende da cidade de entrega. Consulte a <a href="/politica-de-entrega">política de entrega</a> e confirme a previsão com a equipe.</p></details><details><summary>Como consultar a garantia?</summary><p>Informe a marca e o modelo da bateria à equipe comercial para consultar a cobertura do fabricante.</p></details></section>
  </SectionPage>;
}
