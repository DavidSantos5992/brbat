import Image from "next/image";
import { brands, products } from "@/lib/catalog";
import styles from "./page.module.css";
export const metadata = {title:"Marcas de baterias | BR BAT"};
export default function Page() {
  return <main id="conteudo">
    <header className={styles.banner}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h1>Nossas Marcas</h1>
          <p>Trabalhamos com marcas de baterias reconhecidas pela qualidade, inovação e confiança no mercado brasileiro, para garantir que nossos revendedores tenham sempre o melhor para oferecer.</p>
          <a href="/produtos" className="button button-red">Solicitar Orçamento</a>
        </div>
        <div className={styles.batteries}>
          <Image className={styles.pair} src="/images/brands-motorlight-kondor.png" alt="Baterias Motorlight e Kondor" width={1931} height={814} sizes="(max-width: 767px) 68vw, (max-width: 1199px) 40vw, 620px" preload />
          <Image className={styles.brmax} src="/images/brands-brmax.png" alt="Bateria BRMax" width={1536} height={1024} sizes="(max-width: 767px) 40vw, (max-width: 1199px) 23vw, 340px" preload />
        </div>
      </div>
    </header>
    <section className="container inside-body" aria-labelledby="catalogo-marcas">
      <div className={styles.catalogIntro}>
        <h2 id="catalogo-marcas">Marcas de baterias</h2>
        <p>Escolha a marca para consultar os modelos do catálogo BR BAT.</p>
      </div>
    <div className="brand-grid">{brands.map(brand => {
      const models = products.filter(p => p.brand === brand);
      return <a key={brand} className="brand-tile" href={"/produtos?marca="+encodeURIComponent(brand)}>
        <img src={models[0].image} alt="" width="180" height="135"/><div><h2>{brand}</h2><p>{models.length} modelos</p><span className="text-link">Ver catálogo ↗</span></div>
      </a>;
    })}</div>
    </section>
  </main>;
}
