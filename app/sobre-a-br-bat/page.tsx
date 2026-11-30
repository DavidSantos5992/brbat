import { SectionPage } from "@/components/section-page";
export const metadata = {title:"Sobre a BR BAT | Distribuição"};
export default function Page() {
  return <SectionPage title="Sobre a BR BAT" description="Distribuição de baterias multimarcas para lojas, oficinas e autopeças de São Paulo.">
    <div className="story"><div className="reading"><h2>Do primeiro galpão à frota própria</h2><p>A BR BAT começou em um pequeno galpão em Osasco. Com o apoio da família, o fundador cuidava das vendas, entregas, coleta de baterias usadas e atendimento de garantia.</p><p>A pronta entrega aproximou a distribuidora das lojas de baterias e oficinas. Com novos parceiros, entre eles a Kondor, a empresa ampliou sua presença na capital e no interior de São Paulo.</p><h2>Atendimento às revendas</h2><p>Hoje a equipe combina distribuição com frota própria e orientação técnica para ajudar o lojista a escolher o modelo adequado e organizar a reposição do estoque.</p><a className="button button-red" href="/seja-um-revendedor">Conheça a parceria ↗</a></div><img src="/images/distribuicao.webp" alt="Distribuição de baterias BR BAT"/></div>
  </SectionPage>;
}
