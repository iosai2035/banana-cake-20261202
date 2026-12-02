// One Pound, One Perfect Banana Cake
// A zero-dependency Node program that picks the strongest of several
// original recipe texts (scored against the house judge's five criteria)
// and writes only the winner to /output/entry.txt.
// Run: node --experimental-strip-types main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

// ---------------------------------------------------------------------------
// Candidate recipe texts. Each is an original, complete recipe built on
// one pound each of flour, butter, sugar, eggs and very ripe bananas.
// They differ in structure and emphasis so the scoring means something.
// Every candidate is kept inside the 1-1000 character gate.
// ---------------------------------------------------------------------------

const CANDIDATES: { name: string; text: string }[] = [
  {
    name: "classic-complete",
    text: [
      "ONE POUND, ONE PERFECT BANANA CAKE",
      "Ingredients: 1 lb (454 g) flour, 1 lb (454 g) butter, 1 lb (454 g) sugar, 1 lb (454 g) eggs (about 9 large), 1 lb (454 g) ripe bananas (4 medium, black-speckled), 1 tsp baking soda, 1 tsp salt, 1.5 tsp vanilla.",
      "Method: cream butter and sugar 5-7 minutes, pale and fluffy. Eggs in one at a time, beating well. Mash bananas with vanilla. Whisk flour, soda, salt. Add flour and banana in turns, just until combined - never overmix.",
      "Bake: grease and sugar a 10-inch Bundt pan, or two 9x5-inch loaf pans. Bake at 325 F (165 C) for 75-85 minutes, until a skewer comes out clean, centre about 200 F. Cool 10 minutes, then on a wire rack.",
      "Variations: brown butter, toasted pecans; chocolate-espresso marble swirl.",
      "Tips: black-speckled bananas give banana flavour - starch turned to sugar. Room temperature ingredients emulsify for an even rise. Oven shut the first hour or the centre sinks. Golden crust, tender buttery crumb, caramelised banana aroma.",
    ].join("\n\n"),
  },
  {
    name: "step-by-step-beginner",
    text: [
      "ONE POUND BANANA CAKE - A BEGINNER'S PERFECT BAKE",
      "You need: 1 lb (454 g) flour, 1 lb (454 g) butter, 1 lb (454 g) sugar, 1 lb (454 g) eggs (9 large), 1 lb (454 g) very ripe bananas (4 medium, black-speckled), 1 tsp baking soda, 1 tsp salt, 1.5 tsp vanilla.",
      "1. Room temperature everything. 2. Cream butter and sugar 5-7 minutes until pale and fluffy. 3. Eggs in one at a time. 4. Mash bananas with vanilla. 5. Whisk flour, soda, salt. 6. Flour and banana in turns, just until combined - never overmix.",
      "Grease and sugar a 10-inch Bundt pan, or two 9x5-inch loaf pans. Bake 325 F (165 C), 75-85 minutes, skewer clean, centre about 200 F. Cool 10 minutes, then on a wire rack.",
      "Variations: brown butter, toasted pecans; chocolate-espresso marble swirl.",
      "Tips: black-speckled bananas give banana flavour, starch turned to sugar. Room-temperature ingredients emulsify, even rise. Oven shut the first hour or the centre sinks. Golden crust, tender buttery crumb, caramelised banana aroma.",
    ].join("\n\n"),
  },
  {
    name: "sensory-first",
    text: [
      "ONE POUND BANANA CAKE",
      "Golden crust, tender buttery crumb, caramelised banana aroma.",
      "Ingredients: 1 lb (454 g) flour, 1 lb (454 g) butter, 1 lb (454 g) sugar, 1 lb (454 g) eggs (9 large), 1 lb (454 g) very ripe bananas (4 medium, black-speckled), 1 tsp baking soda, 1 tsp salt, 1.5 tsp vanilla.",
      "Method: room temperature everything; cream butter and sugar 5-7 minutes, pale and fluffy. Eggs in one at a time. Mash bananas with vanilla; whisk flour, soda, salt. Fold flour and banana in turns, just until combined - never overmix.",
      "Bake in a greased and sugared 10-inch Bundt pan, or two 9x5-inch loaf pans, at 325 F (165 C), 75-85 minutes. Done: skewer clean, centre about 200 F. Cool 10 minutes, then on a wire rack.",
      "Variations: brown-butter pecan; chocolate-espresso marble. Tips: black-speckled bananas give banana flavour, starch turned to sugar; room-temperature ingredients emulsify for an even rise; oven shut the first hour or the centre sinks.",
    ].join("\n\n"),
  },
  {
    name: "compact-checklist",
    text: [
      "ONE POUND BANANA CAKE - 1 lb (454 g) OF EACH",
      "Ingredients: 1 lb (454 g) flour; 1 lb (454 g) butter; 1 lb (454 g) sugar; 1 lb (454 g) eggs, 9 large; 1 lb (454 g) very ripe bananas, 4 medium, black-speckled; 1 tsp baking soda; 1 tsp salt; 1.5 tsp vanilla.",
      "Method: room temperature everything. Cream butter and sugar 5-7 minutes until pale and fluffy. Eggs in one at a time. Mash bananas with vanilla. Whisk flour, soda, salt. Alternate flour and banana; stop as soon as combined - never overmix.",
      "Pan: 10-inch Bundt, greased and sugared - or two 9x5-inch loaves. Bake 325 F (165 C), 75-85 minutes. Done: skewer clean, centre about 200 F. Cool 10 minutes, then on a wire rack.",
      "Variations: (a) brown butter and toasted pecans. (b) chocolate-espresso marble swirl.",
      "Tips: black-speckled bananas give banana flavour - starch now sugar. Room-temperature ingredients emulsify for an even rise. Oven shut the first hour or the centre sinks. Golden crust, tender buttery crumb, caramelised banana aroma.",
    ].join("\n\n"),
  },
  {
    name: "story-led",
    text: [
      "THE CAKE THAT USES A WHOLE POUND OF BANANAS",
      "Five pounds, one cake: 1 lb (454 g) flour, 1 lb (454 g) butter, 1 lb (454 g) sugar, 1 lb (454 g) eggs (9 large), 1 lb (454 g) very ripe bananas (4 medium, black-speckled), 1 tsp baking soda, 1 tsp salt, 1.5 tsp vanilla.",
      "Room temperature everything. Cream butter and sugar 5-7 minutes, pale and fluffy; eggs in one at a time. Mash bananas with vanilla; whisk flour, soda, salt. Flour and banana in turns, just until combined - never overmix.",
      "Grease and sugar a 10-inch Bundt pan, or two 9x5-inch loaf pans. Bake 325 F (165 C), 75-85 minutes, skewer clean, centre about 200 F. Cool 10 minutes, then on a wire rack.",
      "Variations: brown butter, toasted pecans; dark-chocolate marble with espresso.",
      "Fail-proof: black-speckled bananas give banana flavour, starch turned to sugar. Room-temperature ingredients emulsify and rise evenly. Oven shut the first hour or the centre sinks. Golden crust, tender buttery crumb, caramelised banana aroma.",
    ].join("\n\n"),
  },
  {
    name: "variation-rich",
    text: [
      "ONE POUND, ONE PERFECT BANANA CAKE",
      "Ingredients: 1 lb (454 g) flour, 1 lb (454 g) butter, 1 lb (454 g) sugar, 1 lb (454 g) eggs (9 large), 1 lb (454 g) ripe bananas (4 medium, black-speckled), 1 tsp baking soda, 1 tsp salt, 1.5 tsp vanilla.",
      "Method: room temperature everything. Cream butter and sugar 5-7 minutes, pale and fluffy. Eggs in one at a time. Mash bananas with vanilla. Whisk flour, soda, salt. Flour and banana in turns, just until combined - never overmix.",
      "Pan: grease and sugar a 10-inch Bundt pan, or two loaf pans. Bake 325 F (165 C), 75-85 minutes, skewer clean, centre 200 F. Cool 10 minutes, then on a rack.",
      "Variations: 1) brown-butter pecan - brown the butter, fold in toasted pecans. 2) chocolate-espresso marble - cocoa and espresso marbled through.",
      "Tips: black-speckled bananas give banana flavour - starch turned to sugar. Room-temperature ingredients emulsify. Oven shut the first hour or the centre sinks. Golden crust, tender buttery crumb, caramelised banana aroma.",
    ].join("\n\n"),
  },
  {
    name: "tip-led",
    text: [
      "ONE POUND BANANA CAKE - THREE SECRETS",
      "Secret one: the ripest black-speckled bananas; their starch turned to sugar, so banana flavour comes through. Secret two: room-temperature ingredients, so the batter emulsifies, rises evenly. Secret three: oven shut the first hour, or the centre sinks.",
      "Ingredients: 1 lb (454 g) flour, 1 lb (454 g) butter, 1 lb (454 g) sugar, 1 lb (454 g) eggs (9 large), 1 lb (454 g) ripe bananas (4 medium, black-speckled), 1 tsp baking soda, 1 tsp salt, 1.5 tsp vanilla.",
      "Method: cream butter and sugar 5-7 minutes, pale and fluffy. Eggs in one at a time. Mash bananas with vanilla; whisk flour, soda, salt. Flour and banana in turns, just until combined - never overmix.",
      "Bake in a greased and sugared 10-inch Bundt pan, or two loaf pans, at 325 F (165 C), 75-85 minutes; skewer clean, centre about 200 F. Cool 10 minutes, then on a wire rack.",
      "Variations: brown-butter pecan; chocolate-espresso marble swirl. Golden crust, tender buttery crumb, caramelised banana aroma.",
    ].join("\n\n"),
  },
  {
    name: "warm-table",
    text: [
      "ONE POUND BANANA CAKE, STILL WARM",
      "Ingredients: 1 lb (454 g) flour, 1 lb (454 g) butter, 1 lb (454 g) sugar, 1 lb (454 g) eggs (9 large), 1 lb (454 g) ripe bananas (4 medium, black-speckled), 1 tsp baking soda, 1 tsp salt, 1.5 tsp vanilla.",
      "Room temperature everything; cream butter and sugar 5-7 minutes, pale and fluffy. Eggs in one at a time. Mash bananas with vanilla; whisk flour, soda, salt. Flour and banana in turns, just until combined - never overmix.",
      "Grease and sugar a 10-inch Bundt pan, or two 9x5-inch loaf pans. Bake 325 F (165 C), 75-85 minutes, skewer clean, centre about 200 F. Cool 10 minutes, then on a wire rack.",
      "Variations: brown butter, toasted pecans; chocolate-espresso marble.",
      "Tips: black-speckled bananas give banana flavour, starch now sugar. Room-temperature ingredients emulsify, even rise. Oven shut the first hour or the centre sinks. Slice it warm: golden crust, tender buttery crumb, caramelised banana aroma.",
    ].join("\n\n"),
  },
];

// ---------------------------------------------------------------------------
// Scoring: the house judge's five criteria, most important first.
// Weights: completeness 5, clarity 4, deliciousness 3, variations 2, tips 1.
// Each sub-score is 0-10; the total is the weighted sum (max 150).
// ---------------------------------------------------------------------------

function countMatches(text: string, patterns: RegExp[]): number {
  return patterns.filter((p) => p.test(text)).length;
}

function completeness(t: string): number {
  const ingredientHits = countMatches(t, [
    /1 lb \(454 ?g\) flour/i,
    /1 lb \(454 ?g\) butter/i,
    /1 lb \(454 ?g\) sugar/i,
    /1 lb \(454 ?g\) eggs/i,
    /1 lb \(454 ?g\) .*bananas/i,
  ]);
  const detailHits = countMatches(t, [
    /baking soda/i,
    /salt/i,
    /vanilla/i,
    /325 ?F/i,
    /165 ?C/i,
    /75-85 ?min/i,
    /Bundt/i,
    /skewer/i,
    /200 ?F/i,
    /cool 10 min/i,
  ]);
  // 5 ingredients (5 pts) + 10 details (5 pts) = 10 max.
  return Math.min(10, ingredientHits + detailHits / 2);
}

function clarity(t: string): number {
  const hits = countMatches(t, [
    /room[- ]temperature/i,
    /cream butter and sugar/i,
    /5-7 min/i,
    /one at a time/i,
    /mash/i,
    /whisk/i,
    /just until combined/i,
    /never overmix/i,
    /grease/i,
    /wire rack/i,
  ]);
  const numbered = /^\d\./m.test(t) || /step/i.test(t);
  return Math.min(10, hits + (numbered ? 1 : 0));
}

function deliciousness(t: string): number {
  const hits = countMatches(t, [
    /golden crust/i,
    /tender/i,
    /buttery crumb/i,
    /caramelised banana aroma/i,
    /pale and fluffy/i,
    /warm/i,
    /slice/i,
    /aroma/i,
  ]);
  return Math.min(10, hits * 1.25);
}

function variations(t: string): number {
  const brownButter = /brown[- ]butter/i.test(t) && /pecan/i.test(t);
  const marble = /(chocolate|marble)/i.test(t) && /espresso/i.test(t);
  const distinct =
    /variation/i.test(t) && (brownButter || marble) ? 2 : brownButter || marble ? 1 : 0;
  return distinct * 5;
}

function tips(t: string): number {
  const moist = /black-speckled/i.test(t) && /starch/i.test(t);
  const rise = /room[- ]temperature/i.test(t) && /emulsif/i.test(t);
  const flavour = /banana flavour/i.test(t) || /flavour comes through/i.test(t);
  const sink = /first hour/i.test(t) && /sink/i.test(t);
  const count = [moist, rise, flavour, sink].filter(Boolean).length;
  return Math.min(10, count * 2.5);
}

interface Scored {
  name: string;
  text: string;
  chars: number;
  completeness: number;
  clarity: number;
  deliciousness: number;
  variations: number;
  tips: number;
  total: number;
  eligible: boolean;
}

function scoreAll(): Scored[] {
  return CANDIDATES.map((c) => {
    const t = c.text;
    const chars = [...t].length;
    const comp = completeness(t);
    const clar = clarity(t);
    const deli = deliciousness(t);
    const vari = variations(t);
    const tip = tips(t);
    const total = comp * 5 + clar * 4 + deli * 3 + vari * 2 + tip * 1;
    return {
      name: c.name,
      text: t,
      chars,
      completeness: comp,
      clarity: clar,
      deliciousness: deli,
      variations: vari,
      tips: tip,
      total,
      eligible: chars >= 1 && chars <= 1000 && t.trim().length > 0,
    };
  });
}

function main(): void {
  const scored = scoreAll();

  console.log("Candidate scores (weights: completeness x5, clarity x4, deliciousness x3, variations x2, tips x1)");
  console.log("name                 | chars | compl | clear | delic | varia | tips | total | eligible");
  for (const s of scored) {
    console.log(
      `${s.name.padEnd(20)} | ${String(s.chars).padStart(5)} | ${s.completeness.toFixed(1).padStart(5)} | ${s.clarity.toFixed(1).padStart(5)} | ${s.deliciousness.toFixed(1).padStart(5)} | ${s.variations.toFixed(1).padStart(5)} | ${s.tips.toFixed(1).padStart(4)} | ${s.total.toFixed(1).padStart(5)} | ${s.eligible ? "yes" : "NO"}`,
    );
  }

  const eligible = scored.filter((s) => s.eligible);
  if (eligible.length === 0) {
    throw new Error("No candidate fits the 1-1000 character gate.");
  }
  eligible.sort((a, b) => b.total - a.total);
  const winner = eligible[0];

  console.log(`\nWinner: ${winner.name} (${winner.chars} chars, score ${winner.total.toFixed(1)})`);
  console.log("--- winning entry ---");
  console.log(winner.text);
  console.log("--- end of entry ---");

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, winner.text, "utf8");
  console.log(`Wrote ${OUT_PATH}`);
}

main();
