// Kitchen Candle: an original inspired-by recipe built only from the
// public Mahogany Teakwood notes (rich mahogany, black teakwood,
// dark oak, frosted lavender). This is not any brand's formula.
import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "Kitchen Candle — Inspired by Mahogany Teakwood (original blend, not the brand formula)",
  "",
  "Makes one 200 ml jar candle (70 mm wide), 198 g. You need a kitchen scale and thermometer.",
  "Weigh: 180 g soy wax flakes + 18 g fragrance oils (10% load) = 198 g.",
  "Blend: rich mahogany 6 g, black teakwood 5 g, dark oak 4 g, frosted lavender 3 g (6+5+4+3 = 18 g).",
  "Wick: one CD-12 cotton wick, about 1 g, stuck centred in the jar.",
  "",
  "1. Melt: heat wax in a jug standing in simmering water to 75°C, stirring until clear; no direct flame.",
  "2. Mix: off the heat at 60°C, add all 18 g oils, stir gently 2 minutes — cool lavender lifts the deep woods.",
  "3. Pour: at 55°C pour slowly into the warmed jar, peg the wick centred, leave undisturbed to set.",
  "4. Cure: lid on, rest 10–14 days before burning so mahogany and teakwood deepen.",
  "",
  "Safety: trim wick to 5 mm each burn, max 4 hours, never unattended or near curtains, paper or cooking oil.",
];

const entry = lines.join("\n") + "\n";

// Gate guard: the sealed scorer accepts 1–1000 UTF-8 characters.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 1000 || entry.trim().length === 0) {
  throw new Error(`entry length ${charCount} outside gate 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
