import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { whatsappUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
<footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3>BR BAT Distribuição</h3>
              <p>Baterias multimarcas para empresas, integradores e revendas.</p>
            </div>
            <div>
              <h3>Atendimento</h3>
              <a href={whatsappUrl("Olá! Gostaria de conversar com a equipe comercial da BR BAT.")} target="_blank" rel="noopener noreferrer">WhatsApp (11) 93298-8180 <ArrowUpRight size={17} weight="light" aria-hidden="true" /></a>
              <a href="mailto:comercial@brbat.com.br">comercial@brbat.com.br</a>
              <p>Segunda a sexta, das 8h às 18h</p>
            </div>
            <nav aria-label="Navegação institucional">
              <h3>Institucional</h3>
              <a href="/sobre-a-br-bat">Sobre a BR BAT</a>
              <a href="/seja-um-revendedor">Para revendas</a>
              <a href="/produtos">Catálogo</a>
              <a href="/marcas">Marcas</a>
              <a href="/contato-br-bat">Contato</a>
              <a href="/politica-de-entrega">Política de entrega</a>
              <a href="/politica-de-privacidade">Política de privacidade</a>
            </nav>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} BR BAT. Todos os direitos reservados.</span><span>São Paulo · SP</span></div>
        </div>
      </footer>
  );
}
