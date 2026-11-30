"use client";
import { whatsappUrl } from "@/lib/whatsapp";

export function ResellerForm() {
  return <form className="quote-form interest" onSubmit={e => {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const message = ["Olá! Quero comprar baterias para revenda.", ...Array.from(fields, ([name,value]) => name + ": " + String(value).trim())].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }}>
    <h2>Apresente sua empresa</h2>
    <label className="field">Nome da empresa<input name="Empresa" autoComplete="organization" required maxLength={120} /></label>
    <label className="field">Seu nome<input name="Contato" autoComplete="name" required maxLength={120} /></label>
    <label className="field">Cidade / UF<input name="Cidade / UF" placeholder="Ex.: Campinas / SP" required maxLength={100} /></label>
    <button className="button button-red">Conversar sobre revenda ↗</button>
  </form>;
}
