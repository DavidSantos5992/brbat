import { SectionPage } from "@/components/section-page";
export const metadata = {title:"Política de privacidade | BR BAT"};
export default function Page() {
  return <SectionPage title="Política de privacidade" description="Como os dados são usados nesta demonstração da BR BAT.">
    <article className="reading"><h2>Lista de orçamento</h2><p>O navegador guarda os identificadores dos modelos escolhidos e suas quantidades neste dispositivo. A lista pode ser retomada ao voltar ao catálogo. Para apagar um item, use “Remover” na revisão da lista. Limpar os dados deste site no navegador também apaga a seleção.</p>
    <h2>Cotação e interesse em revenda</h2><p>As informações digitadas nos formulários compõem uma mensagem para o atendimento comercial. Ao clicar no botão de WhatsApp, o navegador abre esse serviço com o texto preenchido. Você pode revisar a mensagem antes de enviá-la à BR BAT.</p>
    <h2>Serviços externos</h2><p>O WhatsApp e o serviço de mapas tratam os dados de acesso conforme suas próprias políticas. O link de e-mail abre o aplicativo de sua preferência.</p><h2>Contato</h2><p>Para dúvidas sobre os dados que compartilhou com a equipe comercial, escreva para <a href="mailto:comercial@brbat.com.br">comercial@brbat.com.br</a>.</p></article>
  </SectionPage>;
}
