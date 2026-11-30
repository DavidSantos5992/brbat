import Image from "next/image";
import { ResellerForm } from "@/components/reseller-form";
import styles from "./page.module.css";

export const metadata = {title:"Seja um revendedor | BR BAT"};

export default function Page() {
  return <main id="conteudo">
    <header className={styles.banner}>
      <div className={styles.bannerInner}>
        <div className={styles.copy}>
          <h1>Seja um Revendedor BR BAT</h1>
          <p>Faça parte da rede que conecta as melhores marcas de baterias automotivas aos lojistas e oficinas de São Paulo. Amplie seu portfólio, aumente sua margem de lucro e tenha o suporte de uma distribuidora referência no mercado.</p>
          <a className="button button-red" href="#interesse">Quero ser Revendedor</a>
        </div>
        <Image className={styles.person} src="/images/reseller-person.webp" alt="Revendedor segurando uma bateria Kondor" width={390} height={420} sizes="(max-width: 767px) 260px, 307px" preload />
      </div>
    </header>

    <div className="container inside-body">
      <div className="story">
        <section className={styles.requirements} aria-labelledby="requisitos-revenda">
          <h2 id="requisitos-revenda">Requisitos para Revender</h2>
          <p>Buscamos parceiros comprometidos, que atendam a critérios como:</p>
          <ul>
            <li>Experiência no setor automotivo, autopeças ou varejo</li>
            <li>Estrutura para atendimento local e espaço físico adequado</li>
            <li>Equipe comercial dedicada</li>
            <li>Capital de giro compatível com o negócio</li>
            <li>Localização estratégica em São Paulo e região</li>
          </ul>
          <a className="button button-red" href="#interesse">Quero ser Revendedor</a>
        </section>
        <div id="interesse"><ResellerForm /></div>
      </div>

      <section className={styles.partnership} aria-labelledby="parceria-revenda">
        <h2 id="parceria-revenda">Como funciona a parceria</h2>
        <div className={styles.details}>
          <p>Informe sua empresa e sua região de atuação. A equipe comercial conversa com você sobre o perfil dos clientes, volume de compras e modelos para o estoque.</p>
          <div><h3>Condições comerciais</h3><p>Consulte disponibilidade, formas de pagamento e condições para reposição com a equipe responsável pela sua região.</p></div>
          <div><h3>Entrega e suporte</h3><p>A BR BAT atende a capital e o interior de São Paulo com frota própria e orientação na escolha das baterias.</p><a className="text-link" href="/marcas">Conhecer as marcas ↗</a></div>
        </div>
      </section>
    </div>
  </main>;
}
