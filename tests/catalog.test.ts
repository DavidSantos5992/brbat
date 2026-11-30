import assert from "node:assert/strict";
import test from "node:test";
import { filterProducts, products } from "../lib/catalog.ts";

const empty = { brand: "", query: "", category: "", polarity: "", amperages: [], ccaValues: [] };

test("catálogo combina categoria, marca, polaridade, amperagem e CCA", () => {
  const result = filterProducts({ ...empty, brand: "Kondor", category: "Kondor", polarity: "Direita", amperages: ["60 Ah"], ccaValues: ["430 A"] });
  assert.ok(result.length > 0);
  assert.ok(result.every(product => product.brand === "Kondor" && product.category === "Kondor" && product.polarity === "Direita" && product.amperage === "60 Ah" && product.cca === "430 A"));
});

test("múltiplas amperagens são alternativas e busca ignora acentos", () => {
  const result = filterProducts({ ...empty, amperages: ["40 Ah", "60 Ah"] });
  assert.ok(result.some(product => product.amperage === "40 Ah"));
  assert.ok(result.some(product => product.amperage === "60 Ah"));
  assert.ok(result.every(product => ["40 Ah", "60 Ah"].includes(product.amperage)));
  assert.ok(filterProducts({ ...empty, query: "tracionaria" }).length > 0);
});

test("limpar critérios restaura o catálogo e combinações sem correspondência ficam vazias", () => {
  assert.equal(filterProducts(empty).length, products.length);
  assert.equal(filterProducts({ ...empty, brand: "Moura", category: "Linha Tracionária" }).length, 0);
});
