import { applications } from "./content.ts";

export const commercialPhone = "5511932988180";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${commercialPhone}?text=${encodeURIComponent(message)}`;
}

export const resellerUrl = whatsappUrl(
  "Olá! Tenho interesse em comprar baterias para revenda. Gostaria de conversar com a equipe comercial da BR BAT.",
);

export function quoteUrl(fields: {
  application: string;
  city: string;
  model: string;
  quantity: string;
}): string {
  const application = applications.find((item) => item.value === fields.application);
  const city = fields.city.trim();
  const model = fields.model.trim();
  const quantity = fields.quantity.trim();

  if (!application) throw new Error("Selecione a aplicação da bateria.");
  if (!city) throw new Error("Informe a cidade e o estado de entrega.");
  if (quantity && (!/^\d+$/.test(quantity) || !Number.isSafeInteger(Number(quantity)) || Number(quantity) < 1)) {
    throw new Error("Informe uma quantidade inteira maior que zero.");
  }

  const lines = [
    "Olá! Gostaria de solicitar uma cotação com a BR BAT.",
    "",
    `Aplicação: ${application.label}`,
    `Cidade / UF: ${city}`,
  ];
  if (model) lines.push(`Marca e modelo: ${model}`);
  if (quantity) lines.push(`Quantidade: ${quantity}`);
  return whatsappUrl(lines.join("\n"));
}
