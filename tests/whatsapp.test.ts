import { test } from "node:test";
import assert from "node:assert/strict";
import { quoteUrl, resellerUrl } from "../lib/whatsapp.ts";

test("cotação preserva acentos, quebras de linha e caracteres especiais", () => {
  const url = new URL(quoteUrl({ application: "golf", city: " São Paulo / SP ", model: "Marca A&B + 48 V", quantity: "2" }));
  assert.equal(url.origin + url.pathname, "https://wa.me/5511932988180");
  assert.equal(url.searchParams.get("text"), [
    "Olá! Gostaria de solicitar uma cotação com a BR BAT.", "",
    "Aplicação: Carrinhos de golfe", "Cidade / UF: São Paulo / SP",
    "Marca e modelo: Marca A&B + 48 V", "Quantidade: 2",
  ].join("\n"));
});

test("cotação aceita campos opcionais vazios", () => {
  const text = new URL(quoteUrl({ application: "data-centers", city: "Campinas / SP", model: " ", quantity: "" })).searchParams.get("text")!;
  assert.ok(text.includes("Aplicação: Data centers"));
  assert.ok(!text.includes("Marca e modelo:"));
  assert.ok(!text.includes("Quantidade:"));
});

test("cotação rejeita aplicação desconhecida, cidade vazia e quantidades inválidas", () => {
  const valid = { application: "geradores", city: "Santos / SP", model: "", quantity: "1" };
  assert.throws(() => quoteUrl({ ...valid, application: "inexistente" }), /aplicação/);
  assert.throws(() => quoteUrl({ ...valid, city: "  " }), /cidade/);
  for (const quantity of ["0", "-1", "1.5", "abc", "Infinity", "9007199254740992"]) {
    assert.throws(() => quoteUrl({ ...valid, quantity }), /quantidade/);
  }
});

test("revenda utiliza o contato comercial e a mensagem específica", () => {
  const url = new URL(resellerUrl);
  assert.equal(url.pathname, "/5511932988180");
  assert.match(url.searchParams.get("text")!, /revenda/);
});
