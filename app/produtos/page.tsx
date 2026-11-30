import { Catalog } from "@/components/catalog";
export const metadata = { title: "Catálogo de baterias | BR BAT" };
export default async function Page({ searchParams }: { searchParams: Promise<{marca?: string}> }) {
  const { marca } = await searchParams;
  return <main id="conteudo">
    <header className="catalog-banner">
      <div className="catalog-banner-copy">
        <h1>Solicite Orçamento</h1>
        <p>Selecione os produtos de interesse, adicione ao carrinho e envie sua solicitação. Nossa equipe comercial entrará em contato rapidamente com as melhores condições para o seu negócio.</p>
      </div>
    </header>
    <div className="container inside-body"><Catalog initialBrand={marca || ""} /></div>
  </main>;
}
