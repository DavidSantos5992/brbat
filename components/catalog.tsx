"use client";

import { useEffect, useState } from "react";
import { amperages, brands, categories, ccaValues, filterProducts, products } from "@/lib/catalog";
import { whatsappUrl } from "@/lib/whatsapp";

const storageKey = "brbat.lista-cotacao.v1";
type Quantities = Record<string, number>;

function restoreList(): Quantities {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return Object.fromEntries(products.filter(p => Number.isSafeInteger(saved?.[p.id]) && saved[p.id] > 0).map(p => [p.id, saved[p.id]]));
  } catch { return {}; }
}

export function Catalog({ initialBrand }: { initialBrand: string }) {
  const [brand, setBrand] = useState(brands.includes(initialBrand) ? initialBrand : "");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [polarity, setPolarity] = useState("");
  const [selectedAmperages, setSelectedAmperages] = useState<string[]>([]);
  const [selectedCca, setSelectedCca] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [list, setList] = useState<Quantities>({});
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => { setList(restoreList()); setReady(true); }, []);
  useEffect(() => {
    if (ready) {
      try { localStorage.setItem(storageKey, JSON.stringify(list)); } catch { /* The list remains available in this tab. */ }
    }
  }, [ready, list]);

  const filtered = filterProducts({ brand, query, category, polarity, amperages: selectedAmperages, ccaValues: selectedCca });
  const selected = products.filter(p => list[p.id]);

  function clearFilters() {
    setQuery(""); setBrand(""); setCategory(""); setPolarity(""); setSelectedAmperages([]); setSelectedCca([]);
  }

  function update(id: number, qty: number) {
    setList(current => {
      const next = { ...current };
      if (qty > 0 && Number.isSafeInteger(qty)) next[id] = qty;
      else delete next[id];
      return next;
    });
  }

  return <>
    <button type="button" className="button button-navy catalog-filter-toggle" aria-expanded={filtersOpen} aria-controls="catalog-filters" onClick={() => setFiltersOpen(!filtersOpen)}>{filtersOpen ? "Fechar filtros" : "Filtrar produtos"}</button>
    <div className="catalog-layout">
      <aside id="catalog-filters" className={"catalog-filters" + (filtersOpen ? " is-open" : "")} aria-label="Filtros do catálogo">
        <label className="sr-only" htmlFor="catalog-category">Categorias</label>
        <select id="catalog-category" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">Categorias</option>{categories.map(value => <option key={value}>{value}</option>)}
        </select>
        <label className="filter-heading" htmlFor="catalog-polarity">Polaridade</label>
        <select id="catalog-polarity" value={polarity} onChange={e => setPolarity(e.target.value)}>
          <option value="">Polaridade</option><option>Direita</option><option>Esquerda</option>
        </select>
        <fieldset>
          <legend>Amperagem</legend>
          <div className="filter-options">{amperages.map(value => <label key={value}>
            <input type="checkbox" checked={selectedAmperages.includes(value)} onChange={e => setSelectedAmperages(current => e.target.checked ? [...current, value] : current.filter(item => item !== value))} />
            {value}
          </label>)}</div>
        </fieldset>
        <fieldset>
          <legend>CCA</legend>
          <div className="filter-options">{ccaValues.map(value => <label key={value}>
            <input type="checkbox" checked={selectedCca.includes(value)} onChange={e => setSelectedCca(current => e.target.checked ? [...current, value] : current.filter(item => item !== value))} />
            {value}
          </label>)}</div>
        </fieldset>
        <button type="button" className="text-link" onClick={clearFilters}>Limpar filtros</button>
      </aside>
      <div className="catalog-results">
    <div className="catalog-tools">
      <label className="field">Buscar modelo ou referência<input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Ex.: F60AD ou Motorlight" /></label>
      <label className="field">Marca<select value={brand} onChange={e => setBrand(e.target.value)}><option value="">Todas as marcas</option>{brands.map(b => <option key={b}>{b}</option>)}</select></label>
      <a className="button button-navy" href="#lista">Revisar lista ({selected.length})</a>
    </div>
    <p className="catalog-count" role="status">{filtered.length} {filtered.length === 1 ? "modelo encontrado" : "modelos encontrados"}</p>
    <p className="sr-only" role="status">{notice}</p>
    <div className="product-grid">{filtered.map(p => <article className="product" key={p.id}>
      <img alt="" src={p.image} loading="lazy" width="200" height="140"/>
      <div className="product-info"><small>{p.brand}</small><h2>{p.name}</h2>{p.detail && <p>{p.detail}</p>}</div>
      <button className="button button-outline" disabled={!ready} onClick={() => { update(p.id,(list[p.id] || 0)+1); setNotice(p.name + " adicionada à lista."); }}>{list[p.id] ? "Adicionar mais uma (" + list[p.id] + ")" : "Adicionar à lista"}</button>
    </article>)}</div>
    {!filtered.length && <p>Nenhum modelo corresponde à busca. <button type="button" className="text-link" onClick={clearFilters}>Limpar filtros</button></p>}
      </div>
    </div>
    <section id="lista" className="quote-list"><h2>Sua lista de orçamento</h2>
      {selected.length ? <form onSubmit={event => {event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const lines = selected.map(p => fields.get("qty-" + p.id) + " × " + p.name + (p.sku ? " (ref. " + p.sku + ")" : ""));
        const message = ["Olá! Gostaria de uma cotação para os seguintes modelos:", ...lines].join("\n");
        window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");}}>
        {selected.map(p => <div className="review-row" key={p.id}><strong>{p.name}</strong>
          <label>Quantidade<input type="number" required min="1" step="1" aria-label={"Quantidade de " + p.name} key={list[p.id]} defaultValue={list[p.id]} onBlur={e => {
            const qty = e.currentTarget.valueAsNumber;
            if (Number.isSafeInteger(qty) && qty > 0) update(p.id,qty);
          }} name={"qty-"+p.id}/></label>
          <button type="button" className="text-link" aria-label={"Remover " + p.name} onClick={() => update(p.id,0)}>Remover</button>
        </div>)}
        <button className="button button-red" type="submit">Abrir cotação no WhatsApp ↗</button>
      </form> : <p>Adicione os modelos desejados para revisar as quantidades.</p>}
    </section>
  </>;
}
