import assert from "node:assert/strict";
import test from "node:test";
import { swipeDirection } from "../lib/carousel.ts";

test("arrastar para a esquerda avança e para a direita volta", () => {
  assert.equal(swipeDirection(-120, 12), 1);
  assert.equal(swipeDirection(120, -12), -1);
});

test("toques, pequenos movimentos e rolagem vertical não trocam o slide", () => {
  for (const [x, y] of [[0, 0], [20, 3], [-47, 0], [60, 130], [-90, -120], [80, 80]]) {
    assert.equal(swipeDirection(x, y), 0);
  }
});
