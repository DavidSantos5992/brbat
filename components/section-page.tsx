import type { ReactNode } from "react";

export function SectionPage({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <main id="conteudo">
    <header className="inside-intro"><div className="container">
      <nav aria-label="Caminho da página"><a href="/">Início</a> / {title}</nav>
      <h1>{title}</h1><p>{description}</p>
    </div></header>
    <div className="container inside-body">{children}</div>
  </main>;
}
