import { test } from "node:test";
import assert from "node:assert/strict";
import { buildSalsa, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo salsa verde 500 g heat 3, 12 tacos", () => {
  const r = buildSalsa(demoInput());
  assert.equal(r.ingredients.tomatillo, 340);
  assert.equal(r.ingredients.jalapeno, 25);
  assert.equal(r.ingredients.salt, 5);
  const sum = Object.values(r.ingredients).reduce((s, v) => s + v, 0);
  assert.ok(Math.abs(sum - 500) < 0.001);
  assert.equal(r.heat_score, 4);
  assert.equal(r.salsa_per_taco_g, 41.7);
  assert.equal(r.masa_g, 336);
  assert.equal(r.storage_days, 5);
  assert.deepEqual(r.warnings, ["rest_30"]);
});

test("heat scales the chile and caps the score", () => {
  const mild = buildSalsa({ salsa: "habanero", batch_g: 200, heat: 1, tacos: 10 });
  const hot = buildSalsa({ salsa: "habanero", batch_g: 200, heat: 5, tacos: 10 });
  assert.ok(hot.ingredients.habanero > mild.ingredients.habanero * 3);
  assert.equal(hot.heat_score, 10);
  assert.ok(hot.warnings.includes("very_hot"));
  const sum = Object.values(hot.ingredients).reduce((s, v) => s + v, 0);
  assert.ok(Math.abs(sum - 200) < 0.001);
});

test("guacamole and pico guidance", () => {
  const g = buildSalsa({ salsa: "guacamole", batch_g: 300, heat: 2, tacos: 8 });
  assert.equal(g.storage_days, 1);
  assert.ok(g.warnings.includes("oxidizes"));
  const p = buildSalsa({ salsa: "pico_de_gallo", batch_g: 400, heat: 3, tacos: 10 });
  assert.ok(p.warnings.includes("drain_pico"));
  assert.equal(p.ingredients.tomato, 248);
});

test("salsa macha keeps longest", () => {
  const r = buildSalsa({ salsa: "salsa_macha", batch_g: 250, heat: 3, tacos: 20 });
  assert.equal(r.storage_days, 30);
  assert.equal(r.ingredients.dried_chile, 62.5);
  assert.equal(r.masa_g, 560);
});

test("validation", () => {
  assert.throws(() => buildSalsa({ salsa: "verde", batch_g: 500, heat: 3, tacos: 12 }));
  assert.throws(() => buildSalsa({ salsa: "salsa_roja", batch_g: 0, heat: 3, tacos: 12 }));
  assert.throws(() => buildSalsa({ salsa: "salsa_roja", batch_g: 500, heat: 6, tacos: 12 }));
  assert.throws(() => buildSalsa({ salsa: "salsa_roja", batch_g: 500, heat: 3, tacos: 0 }));
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
