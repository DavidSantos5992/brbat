export const applications = [
  { value: "data-centers", label: "Data centers" },
  { value: "nobreaks", label: "Nobreaks" },
  { value: "tracionarias", label: "Tracionárias" },
  { value: "lavadoras", label: "Lavadoras de piso" },
  { value: "golf", label: "Carrinhos de golfe" },
  { value: "plataformas", label: "Plataformas elevatórias" },
  { value: "nautica", label: "Náutica" },
  { value: "automotiva", label: "Automotiva e pesada" },
  { value: "geradores", label: "Geradores" },
] as const;

export type Application = (typeof applications)[number]["value"];

export const batteryLines = [
  {
    application: "data-centers",
    label: "Data centers",
    title: "Baterias para\ndata centers",
    description: "Fornecimento para sistemas de backup e reposição de bancos de baterias.",
    cta: "Cotar para data center",
    image: "/images/data-centers.webp",
    alt: "Detalhe de um servidor de data center iluminado em azul",
  },
  {
    application: "nobreaks",
    label: "Nobreaks",
    title: "Baterias para\nnobreaks",
    description: "Energia de reserva para manter seus sistemas e equipamentos em operação.",
    cta: "Cotar para nobreak",
    image: "/images/nobreaks.webp",
    alt: "Bateria Kondor para sistemas de energia de reserva",
  },
  {
    application: "tracionarias",
    label: "Tracionárias",
    title: "Baterias\ntracionárias",
    description: "Soluções para lavadoras de piso, carrinhos de golfe e plataformas elevatórias.",
    cta: "Cotar bateria tracionária",
    image: "/images/tracionarias.webp",
    alt: "Carrinho de golfe elétrico com cobertura bege",
  },
  {
    application: "nautica",
    label: "Náutica",
    title: "Baterias para\nsua embarcação",
    description: "Baterias para partida e alimentação dos sistemas de barcos e motos aquáticas.",
    cta: "Cotar bateria náutica",
    image: "/images/nautica.webp",
    alt: "Lancha e motos aquáticas atracadas em uma marina",
  },
  {
    application: "automotiva",
    label: "Automotiva e pesada",
    title: "Energia para\nsua frota",
    description: "Baterias para veículos leves, caminhões, ônibus e máquinas agrícolas.",
    cta: "Cotar para minha frota",
    image: "/images/automotiva.webp",
    alt: "Bateria automotiva Kondor da linha Free",
  },
  {
    application: "geradores",
    label: "Geradores",
    title: "Baterias para\ngeradores",
    description: "Baterias de partida para grupos geradores. Conte com a BR BAT na reposição.",
    cta: "Cotar bateria para gerador",
    image: "/images/geradores.webp",
    alt: "Grupo gerador industrial amarelo",
  },
] as const satisfies readonly {
  application: Application;
  label: string;
  title: string;
  description: string;
  cta: string;
  image: string;
  alt: string;
}[];

export const equipment = [
  {
    application: "lavadoras",
    title: "Lavadoras de piso",
    description: "Se tiver a referência da bateria atual, inclua na consulta.",
    cta: "Cotar para lavadora",
  },
  {
    application: "golf",
    title: "Carrinhos de golfe",
    description: "Informe o modelo do carrinho e a tensão do conjunto, se souber.",
    cta: "Cotar para carrinho de golfe",
  },
  {
    application: "plataformas",
    title: "Plataformas elevatórias",
    description: "Informe a marca e o modelo da plataforma, se souber.",
    cta: "Cotar para plataforma",
  },
] as const;
