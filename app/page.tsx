import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Hero } from "@/components/hero";
import { QuoteForm } from "@/components/quote-form";
import { QuoteLink } from "@/components/quote-link";
import { batteryLines, equipment } from "@/lib/content";

export default function Home() {
  return (
    <>
      <main id="conteudo">
        <Hero />

        <div className="trust-strip" aria-label="Diferenciais BR BAT">
          <ul className="container trust-list">
            <li>Mais de 10 anos de atuação</li>
            <li>Frota própria</li>
            <li>Atendimento em todo o estado de SP</li>
          </ul>
        </div>

        <section className="equipment-section section-pad" aria-labelledby="equipment-title">
          <div className="container">
            <h2 id="equipment-title">Baterias tracionárias por equipamento</h2>
            <p className="section-description">Escolha o equipamento para iniciar a cotação.</p>
            <div className="equipment-grid">
              {equipment.map((item) => (
                <article className="equipment-card" key={item.application}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <QuoteLink application={item.application} className="text-link">
                    {item.cta} <ArrowUpRight size={20} weight="light" aria-hidden="true" />
                  </QuoteLink>
                </article>
              ))}
            </div>
            <div className="generator-strip">
              <div>
                <h2>Baterias para geradores</h2>
                <p>Para partida de grupos geradores. Se souber, informe o modelo do gerador ou a referência da bateria atual.</p>
              </div>
              <QuoteLink application="geradores" className="text-link">
                Cotar bateria para gerador <ArrowUpRight size={20} weight="light" aria-hidden="true" />
              </QuoteLink>
            </div>
          </div>
        </section>

        <section className="quote-section section-pad" id="cotacao" tabIndex={-1} aria-labelledby="quote-title">
          <div className="container quote-grid">
            <div className="quote-intro">
              <h2 id="quote-title">Solicite uma <br />cotação</h2>
              <p>Para reposição, novos projetos ou compra para revenda. Informe a aplicação e a cidade de entrega para iniciar a conversa com a nossa equipe.</p>
            </div>
            <QuoteForm />
          </div>
        </section>

        <section className="about-section section-pad" id="sobre" aria-labelledby="about-title">
          <div className="container about-grid">
            <div className="about-copy">
              <h2 id="about-title">Sobre a BR BAT</h2>
              <p>Distribuímos baterias multimarcas para empresas, lojas e oficinas em São Paulo.</p>
              <a className="text-link about-details" href="/sobre-a-br-bat">Conhecer a BR BAT <ArrowUpRight size={20} aria-hidden="true" /></a>
            </div>
            <div className="reseller-copy" id="revendas">
              <h3>Compra para revenda?</h3>
              <p>Cadastre sua empresa para conversar com a equipe comercial.</p>
              <a className="text-link" href="/seja-um-revendedor">
                Quero ser revendedor <ArrowUpRight size={20} weight="light" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="lines-section section-pad" id="linhas" aria-labelledby="lines-title">
          <div className="container">
            <h2 id="lines-title">Nossas linhas de baterias</h2>
            <div className="lines-grid">
              {batteryLines.map((item) => (
                <QuoteLink key={item.application} application={item.application} className={`line-card line-card-${item.application}`} aria-label={`Cotar baterias para ${item.label}`}>
                  <div className="line-image"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 479px) 45vw, (max-width: 1023px) 30vw, 205px" /></div>
                  <span className="line-label">{item.label}<ArrowUpRight size={20} weight="light" aria-hidden="true" /></span>
                </QuoteLink>
              ))}
            </div>
          </div>
        </section>
      </main>

    </>
  );
}
