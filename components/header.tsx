"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";


const links = [
  { label: "Linhas de baterias", href: "/#linhas" },
  { label: "Catálogo", href: "/produtos" },
  { label: "Marcas", href: "/marcas" },
  { label: "Para revendas", href: "/seja-um-revendedor" },
  { label: "Sobre a BR BAT", href: "/sobre-a-br-bat" },
  { label: "Contato", href: "/contato-br-bat" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="site-header" id="inicio">
      <div className="container header-inner">
        <a className="brand" href="/" aria-label="BR BAT Distribuição — início">
          <Image src="/images/brbat-logo.png" alt="BR BAT Distribuição" width={134} height={50} priority />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
        </nav>
        <a href="/#cotacao" className="button button-navy header-quote">
          Solicitar cotação <ArrowUpRight size={19} weight="light" aria-hidden="true" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          ref={toggle}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={27} aria-hidden="true" /> : <List size={27} aria-hidden="true" />}
        </button>
      </div>
        <nav className={`mobile-nav${open ? " is-open" : ""}`} id="mobile-navigation" aria-label="Navegação no celular" aria-hidden={!open} inert={!open}>
          {links.map((link) => <a key={link.label} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          <a className="button button-navy" href="/#cotacao" onClick={() => setOpen(false)}>
            Solicitar cotação <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </nav>
    </header>
  );
}
