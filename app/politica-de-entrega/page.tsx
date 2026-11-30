import { SectionPage } from "@/components/section-page";
export const metadata = {title:"Política de entrega | BR BAT"};
export default function Page() {
  return <SectionPage title="Política de entrega" description="Consulte a cobertura de distribuição e os prazos de referência em São Paulo.">
    <article className="reading"><h2>Regiões e prazos</h2><dl className="delivery"><div><dt>Região metropolitana de São Paulo</dt><dd>Até 24 horas</dd></div><div><dt>Demais cidades do estado</dt><dd>De 2 a 5 dias úteis</dd></div></dl>
    <h2>Confirmação da entrega</h2><p>Informe a cidade e o estado ao solicitar a cotação. A equipe comercial confirma a disponibilidade dos modelos, o frete e a previsão de entrega para o seu endereço.</p><a className="text-link" href="/contato-br-bat">Consultar atendimento ↗</a></article>
  </SectionPage>;
}
