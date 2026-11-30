"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CaretDown } from "@phosphor-icons/react";
import { applications } from "@/lib/content";
import { quoteUrl } from "@/lib/whatsapp";

export function QuoteForm() {
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const url = quoteUrl({
        application: String(data.get("aplicacao") || ""),
        city: String(data.get("cidade") || ""),
        model: String(data.get("modelo") || ""),
        quantity: String(data.get("quantidade") || ""),
      });
      setError("");
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Confira os dados para continuar.");
    }
  }

  return (
    <form className="quote-form" onSubmit={submit} onChange={() => setError("")} aria-label="Solicitar cotação pelo WhatsApp">
      <div className="form-row">
        <div className="field">
          <label htmlFor="aplicacao">Aplicação</label>
          <div className="select-wrap">
            <select id="aplicacao" name="aplicacao" defaultValue="" required>
              <option value="" disabled>Selecione</option>
              {applications.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
            </select>
            <CaretDown size={16} weight="bold" aria-hidden="true" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="cidade">Cidade / UF</label>
          <input id="cidade" name="cidade" placeholder="Ex.: São Paulo / SP" autoComplete="address-level2" required maxLength={120} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="modelo">Marca e modelo do equipamento ou da bateria</label>
        <input id="modelo" name="modelo" placeholder="Se souber, informe a marca e o modelo" maxLength={200} />
      </div>
      <div className="field">
        <label htmlFor="quantidade">Quantidade</label>
        <input id="quantidade" name="quantidade" type="number" min="1" step="1" placeholder="Se souber, informe a quantidade" inputMode="numeric" />
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-submit">
        <button type="submit" className="button button-red">Solicitar pelo WhatsApp <ArrowUpRight size={20} weight="light" aria-hidden="true" /></button>
        <p>Você será direcionado ao WhatsApp para conversar com nossa equipe.</p>
      </div>
    </form>
  );
}
