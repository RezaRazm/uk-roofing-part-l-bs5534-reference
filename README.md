# UK Roofing Part L & BS 5534 Technical Reference (2026)

Open-source, MIT-licensed technical reference, JSON datasets, and zero-dependency CLI estimator for **UK Building Regulations Approved Document L (England vs Wales)**, **BS 5534:2014+A2:2018** slating and tiling rules, **BS EN 12588** milled lead sheet detailing, and **2026 North West England & North Wales domestic roofing cost benchmarks**.

Maintained as a free homeowner, surveyor, and developer resource by **[NW Roofs](https://nwroofs.co.uk/)** (an independent regional roofing cost guide and quote-matching service operated by Hand On Web Ltd). For the interactive web calculator, see the **[NW Roofs 2026 Roof Cost Calculator](https://nwroofs.co.uk/roof-cost-calculator/)**.

---

## 1. England vs Devolved Wales: Building Regulations Approved Document L

Because Building Regulations are devolved, roofs renovated along the England-Wales border (for example, Cheshire and Wirral vs Wrexham and Flintshire) follow separate statutory Approved Documents.

| Requirement | England (Approved Document L Vol 1) | Wales (Devolved Approved Document L Vol 1) |
|---|---|---|
| **Renovation trigger (thermal element)** | Renovating **>50%** of a roof slope / flat roof area, or **>25%** of the whole external building envelope | Renovating **>50%** of a roof slope / flat roof area, or **>25%** of the whole external building envelope |
| **Target improved U-value (renovated existing roof)** | **`0.16 W/m²K`** | **`0.16 W/m²K`** |
| **Limiting U-value (new roof element / extension)** | **`0.15 W/m²K`** | **`0.13 W/m²K`** *(stricter Welsh limit)* |
| **Self-certification route** | NFRC CompetentRoofer (Competent Person Scheme) or local authority Building Notice | NFRC CompetentRoofer (Competent Person Scheme) or Welsh local authority Building Notice |
| **Condensation control standard** | BS 5250 (ventilated cold roof or warm-deck PIR build-up) | BS 5250 (ventilated cold roof or warm-deck PIR build-up) |

Machine-readable file: [`data/part-l-england-vs-wales.json`](./data/part-l-england-vs-wales.json) · Full pitched re-roofing explanation: **[New Pitched Roofs Guide](https://nwroofs.co.uk/new-roofs/)**.

---

## 2. BS 5534:2014+A2:2018 & BS EN 12588 Quick Checklist

Key specification checks for UK domestic pitched roofs, ridges, and chimney flashings:

1. **Mechanical ridge, hip, and verge fixing (BS 5534):** Mortar alone is no longer acceptable as the sole structural fixing for ridge and hip tiles on new or fully re-laid runs. Specify mechanically fixed dry-ridge / dry-hip kits or mechanical clips alongside bedding mortar.
2. **Wind-uplift tile & slate clipping:** Coastal and upland exposure zones (such as Irish Sea Wirral frontages or upland Flintshire/Wrexham slopes) require wind-load fixing specifications with stainless steel or copper nails/clips to prevent wind lift and salt-air nail sickness.
3. **Graded timber battens:** Require strength-graded, preservative-treated battens stamped to BS 5534 (typically `25×50 mm` depending on rafter span and covering weight) over a vapour-permeable breather underlay with rigid eaves support trays.
4. **Milled lead sheet thickness (BS EN 12588):** Specify **Code 4** minimum for stepped cover flashings and front aprons, and **Code 5** for chimney back gutters, valleys, and flat weatherings; keep individual lead lengths `<= 1.5 m` with expansion laps to avoid thermal fatigue splitting.

Machine-readable checklist: [`data/bs5534-leadwork-checklist.json`](./data/bs5534-leadwork-checklist.json) · Detailed guides: **[Roof Repairs Guide](https://nwroofs.co.uk/roof-repairs/)** & **[Chimney & Leadwork Guide](https://nwroofs.co.uk/chimney-leadwork/)**.

---

## 3. 2026 North West England & North Wales Cost Benchmarks (GBP, excl. VAT)

Indicative UK 2026 supply-and-fit ranges verified December 2026 (confirm whether contractor quotes include or exclude 20% UK VAT):

### Pitched Roof Replacements (strip, breather membrane, BS 5534 battens, dry ridge & typical scaffold)

| Property Size | Concrete Interlocking Tiles | Imported Natural Slate | Natural Welsh Slate |
|---|---|---|---|
| **Terraced (40–55 m²)** | £4,500 – £7,500 | £7,000 – £11,500 | £8,500 – £14,000+ |
| **3-Bed Semi (60–80 m²)** | £7,500 – £13,500 | £10,000 – £17,500 | £14,000 – £24,000+ |
| **4-Bed Detached (90–120 m²)** | £10,500 – £18,000 | £14,500 – £23,000 | £19,000 – £30,000+ |

### Flat Roofing Systems (per m² supply & fit)

| System | 2026 Rate per m² | Typical Lifespan | Extra Allowances |
|---|---|---|---|
| **3-Layer Torch-On SBS Felt** | £55 – £85 / m² | 15 – 20 years | OSB3 timber deck replacement: `+£25–£40/m²` |
| **EPDM Rubber Membrane** | £80 – £110 / m² | 25 – 50 years | Warm-roof Part L PIR insulation: `+£35–£55/m²` |
| **GRP Fibreglass** | £95 – £130 / m² | 30+ years | Minimum garage job charge: `£1,350–£3,000+` |

See the full **[Flat Roofing Comparison Guide](https://nwroofs.co.uk/flat-roofing/)** for warm-roof vs cold-roof detailing.

### Common Roof Repairs, Chimneys & Scaffolding

| Scope | 2026 North West Range | Notes |
|---|---|---|
| **Slipped / broken tiles or slates (1–10)** | £150 – £400 | Ladder / roof-ladder access; Welsh slate higher via lead/copper tingles |
| **Ridge tile repointing / re-bedding** | £200 – £900 | Mechanical dry-ridge upgrade typically £450 – £1,100 |
| **Chimney repointing & flaunching** | £300 – £800 | Excl. scaffold; breathable NHL lime mortar advised on pre-1919 stacks |
| **Code 4/5 milled lead chimney flashing** | £400 – £800 | Excl. scaffold; front apron, stepped side flashings, soakers & back gutter |
| **Scaffolding hire** | £350 – £3,000+ | £350–£1,200 eaves/chimney lift; £900–£3,000+ full 3–4 elevation re-roof wrap |

Full regional JSON dataset (including council & conservation notes for Chester, Wrexham, Wirral, Cheshire, Warrington, Crewe, Northwich, Ellesmere Port, Flintshire, and Tarporley): [`data/nw-uk-roofing-benchmarks-2026.json`](./data/nw-uk-roofing-benchmarks-2026.json).

---

## 4. Runnable Local CLI Estimator (Zero Dependencies)

Requires Node.js 18+:

```bash
# Estimate a 3-bed semi natural Welsh slate re-roof in Wales (Wrexham / Flintshire Part L)
node scripts/estimate.mjs --scope reroof --property semi --material welsh --jurisdiction wales

# Estimate a 24 m2 EPDM flat roof with OSB3 deck replacement and Part L warm-roof insulation
node scripts/estimate.mjs --scope flat --area 24 --system epdm --deck --warm --jurisdiction england

# Show all options
node scripts/estimate.mjs --help
```

---

## 5. Archival Mirror, Interactive Visualisation & Companion Tools

- **Figshare Permanent DOI (`CC BY 4.0`):** [`10.6084/m9.figshare.35510920.v1`](https://figshare.com/articles/dataset/2026_UK_Roofing_Part_L_England_vs_Wales_BS_5534_North_West_Cost_Benchmarks/35510920)
- **Interactive Tableau Public Benchmark Chart:** [2026 UK Roofing Part L and North West Cost Benchmarks (Tableau Public)](https://public.tableau.com/app/profile/nw.roofs.uk.data/viz/2026UKRoofingPartLandNorthWestCostBenchmarks/Sheet1)
- **Interactive Web Calculator & Regional Guides:** [NW Roofs (`nwroofs.co.uk`)](https://nwroofs.co.uk/) · [2026 UK Roof Cost Calculator](https://nwroofs.co.uk/roof-cost-calculator/)

---

## Disclaimer & Attribution

All figures in this repository are indicative UK 2026 market benchmarks compiled for budgeting and technical reference and do not replace a physical roof survey or formal Local Authority Building Control / conservation officer determination. Maintained by **NW Roofs** ([nwroofs.co.uk](https://nwroofs.co.uk/)), operated by Hand On Web Ltd. Licensed under MIT.
