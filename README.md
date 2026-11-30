# BR BAT — demonstração em Next.js

Site de demonstração com home, catálogo pesquisável de 68 modelos, marcas, revenda, contato, apresentação institucional e políticas, com carrossel, navegação responsiva e cotação pelo WhatsApp. Next.js 16, React 19, TypeScript e Tailwind CSS 4. Requer Node.js 20.9 ou superior; os testes usam Node.js 22.18 ou superior.

```sh
npm install
npm run dev
```

Acesse http://127.0.0.1:4173. Para servir o build de produção, pare o servidor de desenvolvimento e execute:

```sh
npm run build
npm start
```

Verificações:

```sh
npm run typecheck
npm test
npm run build
```

O conteúdo das aplicações fica em `lib/content.ts`. O telefone comercial e as mensagens ficam em `lib/whatsapp.ts`. A cotação abre uma mensagem pronta para **(11) 93298-8180**; o visitante confirma o envio no WhatsApp. A lista de modelos e quantidades do catálogo fica salva no navegador. A demo está marcada como `noindex`.

Os arquivos da demonstração anterior permanecem em `dist/`, junto com `servir.py` e os redirecionamentos, para consulta. A nova aplicação não depende deles em execução.

## Recursos visuais

- Logo, favicon e imagens Kondor: reaproveitados do site local BR BAT.
- Tipografia: [Inter](https://fonts.google.com/specimen/Inter), hospedada localmente com `next/font`.
- Data center: [Grand Valley State University](https://www.gvsu.edu/academics/combined-degree-computer-engineering-bse-and-applied-computer-science-ms.htm).
- Carrinho de golfe: [Chuck’s Custom Carts](https://chuckscustomcarts.com/products/copy-of-club-car-precedent-beige-electric-two-passenger).
- Náutica: [Heather on Her Travels](https://www.heatheronhertravels.com/things-to-do-grand-cayman-in-cayman-islands/).
- Gerador: [Jet Power](https://m.made-in-china.com/product/Silent-Type-Yc6t600L-D22-Water-Cooled-Engine-400kw-Yuchai-Diesel-Generator-Set-500kVA-927842695.html).

As fotografias externas são referências de aplicação para esta demonstração, sem indicar marcas de equipamentos comercializadas pela BR BAT.
