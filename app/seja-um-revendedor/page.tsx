import { SectionPage } from "@/components/section-page";
import { ResellerForm } from "@/components/reseller-form";
export const metadata = {title:"Seja um revendedor | BR BAT"};
export default function Page() {
  return <SectionPage title="Seja um revendedor" description="Abasteça sua loja ou oficina com as linhas de baterias da BR BAT.">
    <div className="story"><div className="reading"><h2>Como funciona a parceria</h2><p>Informe sua empresa e sua região de atuação. A equipe comercial conversa com você sobre o perfil dos clientes, volume de compras e modelos para o estoque.</p><h3>Condições comerciais</h3><p>Consulte disponibilidade, formas de pagamento e condições para reposição com a equipe responsável pela sua região.</p><h3>Entrega e suporte</h3><p>A BR BAT atende a capital e o interior de São Paulo com frota própria e orientação na escolha das baterias.</p><a className="text-link" href="/marcas">Conhecer as marcas ↗</a></div><ResellerForm /></div>
  </SectionPage>;
}
