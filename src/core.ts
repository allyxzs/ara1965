// Mexican Salsa and Tortilla Lab core: salsas, tortillas and taco assembly.
export interface SalsaInput { salsa: string; batch_g: number; heat: number; tacos: number }
export interface SalsaResult {
  salsa: string; batch_g: number; tacos: number;
  ingredients: Record<string, number>; heat_score: number;
  salsa_per_taco_g: number; masa_g: number; storage_days: number;
  warnings: string[];
}

interface SalsaSpec {
  parts: Record<string, number>; hot: string; heatBase: number;
  storageDays: number; rest: boolean;
}

// Parts per 100 g of finished salsa; the hot ingredient scales with heat level.
const SALSAS: Record<string, SalsaSpec> = {
  salsa_verde: { hot: "jalapeno", heatBase: 4, storageDays: 5, rest: true, parts: {
    tomatillo: 68, onion: 14, cilantro: 5, jalapeno: 5, garlic: 3, lime: 4, salt: 1 } },
  salsa_roja: { hot: "serrano", heatBase: 5, storageDays: 5, rest: true, parts: {
    tomato: 70, onion: 12, serrano: 4, garlic: 3, cilantro: 5, lime: 4, salt: 2 } },
  pico_de_gallo: { hot: "jalapeno", heatBase: 3, storageDays: 2, rest: false, parts: {
    tomato: 62, onion: 20, jalapeno: 5, cilantro: 8, lime: 4, salt: 1 } },
  guacamole: { hot: "jalapeno", heatBase: 2, storageDays: 1, rest: false, parts: {
    avocado: 72, onion: 10, tomato: 8, jalapeno: 3, cilantro: 3, lime: 3, salt: 1 } },
  salsa_macha: { hot: "dried_chile", heatBase: 6, storageDays: 30, rest: true, parts: {
    oil: 45, dried_chile: 25, peanuts: 15, sesame: 8, garlic: 5, salt: 2 } },
  habanero: { hot: "habanero", heatBase: 9, storageDays: 14, rest: false, parts: {
    habanero: 18, carrot: 30, onion: 25, lime: 15, garlic: 7, salt: 5 } },
};

const HEAT_FACTOR = [0.4, 0.7, 1, 1.4, 1.9];
const MASA_PER_TORTILLA_G = 28; // one 12 cm corn tortilla

export function demoInput(): SalsaInput {
  return { salsa: "salsa_verde", batch_g: 500, heat: 3, tacos: 12 };
}

const round1 = (v: number): number => Math.round(v * 10) / 10;

export function buildSalsa(input: SalsaInput): SalsaResult {
  const spec = SALSAS[input.salsa];
  if (!spec) throw new Error("unknown salsa: " + input.salsa);
  if (!(input.batch_g > 0) || input.batch_g > 10000)
    throw new Error("batch_g must be in (0, 10000]");
  if (!Number.isInteger(input.heat) || input.heat < 1 || input.heat > 5)
    throw new Error("heat must be an integer in [1, 5]");
  if (!Number.isInteger(input.tacos) || input.tacos < 1 || input.tacos > 500)
    throw new Error("tacos must be an integer in [1, 500]");
  const parts: Record<string, number> = { ...spec.parts };
  parts[spec.hot] = parts[spec.hot] * HEAT_FACTOR[input.heat - 1];
  const totalParts = Object.values(parts).reduce((s, v) => s + v, 0);
  const ingredients: Record<string, number> = {};
  let assigned = 0;
  for (const [name, p] of Object.entries(parts)) {
    ingredients[name] = round1(input.batch_g * p / totalParts);
    assigned += ingredients[name];
  }
  // Fix rounding drift on the largest ingredient so the batch sums exactly.
  const largest = Object.keys(ingredients).reduce((m, k) =>
    ingredients[k] > ingredients[m] ? k : m, Object.keys(ingredients)[0]);
  ingredients[largest] = round1(ingredients[largest] + (input.batch_g - assigned));
  const warnings: string[] = [];
  if (input.heat >= 5) warnings.push("very_hot");
  if (spec.rest) warnings.push("rest_30");
  if (input.salsa === "guacamole") warnings.push("oxidizes");
  if (input.salsa === "pico_de_gallo") warnings.push("drain_pico");
  return {
    salsa: input.salsa, batch_g: input.batch_g, tacos: input.tacos,
    ingredients,
    heat_score: round1(Math.min(10, spec.heatBase * HEAT_FACTOR[input.heat - 1])),
    salsa_per_taco_g: round1(input.batch_g / input.tacos),
    masa_g: input.tacos * MASA_PER_TORTILLA_G,
    storage_days: spec.storageDays, warnings,
  };
}
