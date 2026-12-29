#!/usr/bin/env node
/**
 * Zero-dependency CLI estimator for 2026 UK North West & North Wales roofing costs
 * and England vs Wales Building Regulations Approved Document L thresholds.
 *
 * Interactive web edition: https://nwroofs.co.uk/roof-cost-calculator/
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const benchmarks = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/nw-uk-roofing-benchmarks-2026.json'), 'utf8')
);
const partL = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/part-l-england-vs-wales.json'), 'utf8')
);

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log(`Usage:
  node scripts/estimate.mjs --scope reroof --property <terrace|semi|detached> --material <concrete_tile|imported_slate|welsh_slate> --jurisdiction <england|wales>
  node scripts/estimate.mjs --scope flat --area <m2> --system <torch_on_sbs_felt|epdm_rubber|grp_fibreglass> [--deck] [--warm] --jurisdiction <england|wales>`);
  process.exit(0);
}

const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const scope = getArg('--scope', 'reroof');
const jurisdiction = getArg('--jurisdiction', 'england').toLowerCase() === 'wales' ? 'wales' : 'england';
const reg = partL.jurisdictions[jurisdiction];
const fmt = (n) => `£${Math.round(n).toLocaleString('en-GB')}`;

if (scope === 'flat') {
  const area = Math.max(10, Number(getArg('--area', '20')) || 20);
  const sysKey = getArg('--system', 'epdm_rubber');
  const sys = benchmarks.flatRoofPerM2[sysKey] || benchmarks.flatRoofPerM2.epdm_rubber;
  const deck = args.includes('--deck');
  const warm = args.includes('--warm');

  let lo = Math.max(1250, area * sys.gbpPerM2[0]);
  let hi = Math.max(2000, area * sys.gbpPerM2[1]);
  if (deck) {
    lo += area * benchmarks.flatRoofPerM2.osb3_deck_replacement_extra.gbpPerM2[0];
    hi += area * benchmarks.flatRoofPerM2.osb3_deck_replacement_extra.gbpPerM2[1];
  }
  if (warm) {
    lo += area * benchmarks.flatRoofPerM2.warm_roof_pir_insulation_extra.gbpPerM2[0];
    hi += area * benchmarks.flatRoofPerM2.warm_roof_pir_insulation_extra.gbpPerM2[1];
  }

  console.log(JSON.stringify({
    scope: 'flat',
    areaM2: area,
    system: sysKey,
    deckReplacement: deck,
    warmRoofInsulation: warm,
    exclVatGbp: [lo, hi],
    incl20VatGbp: [Math.round(lo * 1.2), Math.round(hi * 1.2)],
    formattedExclVat: `${fmt(lo)} to ${fmt(hi)}`,
    jurisdiction,
    partLRenovatedTargetWm2K: reg.renovatedExistingRoofUValueWm2K,
    partLNewElementLimitWm2K: reg.newReplacementElementUValueWm2K,
    webCalculator: benchmarks.interactiveCalculatorUrl,
  }, null, 2));
} else {
  const property = getArg('--property', 'semi');
  const material = getArg('--material', 'concrete_tile');
  const match =
    benchmarks.pitchedReRoofFullJob.find((r) => r.property === property && r.material === material) ||
    benchmarks.pitchedReRoofFullJob.find((r) => r.property === 'semi' && r.material === 'concrete_tile');

  const [lo, hi] = match.gbpRange;
  console.log(JSON.stringify({
    scope: 'reroof',
    property: match.property,
    areaM2: match.areaM2,
    material: match.material,
    exclVatGbp: [lo, hi],
    incl20VatGbp: [Math.round(lo * 1.2), Math.round(hi * 1.2)],
    formattedExclVat: `${fmt(lo)} to ${fmt(hi)}`,
    jurisdiction,
    partLRenovatedTargetWm2K: reg.renovatedExistingRoofUValueWm2K,
    partLNewElementLimitWm2K: reg.newReplacementElementUValueWm2K,
    bs5534Note: 'Mechanical ridge/hip/verge fixing required under BS 5534:2014+A2:2018.',
    webCalculator: benchmarks.interactiveCalculatorUrl,
  }, null, 2));
}
