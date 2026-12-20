# Lake Urmia Basin CA-Markov Mid-Term Hindcast Audit (1984-2026)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24248109.svg)](https://doi.org/10.5281/zenodo.24248109)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Open in GEE App](https://img.shields.io/badge/Interactive_Viewer-GEE_Web_App-2C5E3B.svg)](https://gen-lang-client-0825000610.projects.earthengine.app/view/lake-urmia-lulc-audit)

**Author:** Arezoo Rahimi | **ORCID:** [0000-0002-4442-9453](https://orcid.org/0000-0002-4442-9453) | **LinkedIn:** [arezoorahimi](https://www.linkedin.com/in/arezoorahimi/) | **Contact:** `arezoo.rahimi.9121@gmail.com`

**Companion Manuscript (Under Consideration):** Rahimi, A. (2026). *"Auditing Cellular Automata-Markov (CA-Markov) Land-Cover Projections Under Non-Stationary Hydro-Climatic Regimes: A 42-Year Multi-Sensor Earth Observation Benchmark and Mid-Term Hindcast (1984-2026) in the Southern Lake Urmia Basin."* Submitted November 26, 2026 to *Applied Geomatics* (Springer Nature; opted into Research Square *In Review* preprint). *The unpublished manuscript PDF is intentionally excluded from this repository.*

---

## Study Summary

Cellular Automata-Markov (CA-Markov) models are widely used to project land-use and land-cover (LULC) changes in drying closed basins, yet their assumption of constant transition rates is rarely tested against newer satellite observations. This open-science repository pairs a 34-year (1984-2018) historical optical baseline across the Miandoab alluvial plain (`1,277.00 km2` administrative core; Landsat 5 TM, Landsat 7 ETM+, 15 m pan-sharpened Landsat 8 OLI, and 30 m DEM processed in eCognition 9.1 OBIA and TerrSet CA-Markov) with a reproducible Google Earth Engine (JavaScript API) Harmonized Sentinel-2 (`10 m-20 m`) and `30 m` SRTM DEM mid-term audit for July-August 2018, 2022, and 2026 across the wider southern Lake Urmia basin (`2,886.73 km2` bounding box: `45.60E-46.28E, 36.83N-37.26N`). Auditing the 2032 projection at its halfway mark isolates where farmer crop-switching, multi-year drought-to-recovery cycles, and drought-driven shortwave-infrared (SWIR) dry-soil spectral mixing cause real land-cover trajectories to diverge from stationary first-order Markov projections.

> **Interactive 1-Click Viewer:** [Open the 2018 vs. 2026 Split-Panel GEE Web App](https://gen-lang-client-0825000610.projects.earthengine.app/view/lake-urmia-lulc-audit) (no Google Earth Engine account required).

---

## 2018 vs. 2026 Map Preview

| July-August 2018 Baseline (Harmonized Sentinel-2) | July-August 2026 Mid-Term Audit (90.29% OA, Kappa = 0.8867) |
| :---: | :---: |
| ![2018 Baseline LULC](figures/Fig_02a_GEE_Sentinel2_2018_Baseline_7Class_Map.jpg) | ![2026 Audit LULC](figures/Fig_02c_GEE_Sentinel2_2026_Audit_7Class_Map.jpg) |

*Comparison of the 7-class Google Earth Engine Harmonized Sentinel-2 classification across the extended Miandoab and southern Lake Urmia bounding box (`2,886.73 km2`). See also the [2022 drought map](figures/Fig_02b_GEE_Sentinel2_2022_Drought_7Class_Map.jpg), the [2032 CA-Markov baseline map](figures/Fig_01_CAMarkov_2032_Projection_Miandoab.png), and the [2018-2026 area comparison chart](figures/Fig_03_GEE_Audit_Class_Area_Comparison_Chart.png).*

---

## Key Verified Results

### Validation Summary

| Analytical Tier | Extent & Period | Sensors & Processing | Overall Accuracy (OA) | Cohen's Kappa | Reference Sample |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Tier 1: Historical OBIA Baseline** | `1,277.00 km2` Miandoab core (1984-2018) | Landsat 5/7/8 + 30 m DEM (eCognition 9.1 OBIA) | `93.0%` | `0.9100` | `22,511` pixels |
| **Tier 1: 2032 CA-Markov Input/Hindcast** | `1,277.00 km2` Miandoab core (2018 test -> 2032) | TerrSet CA-Markov (1994-2004 matrix) | `89.0%` | `0.8770` | 7-class input grid |
| **Tier 2: GEE Sentinel-2 Mid-Term Audit** | `2,886.73 km2` bounding box (2018, 2022, 2026) | `COPERNICUS/S2_SR_HARMONIZED` + 30 m SRTM DEM (GEE JS) | `90.29%` | `0.8867` | `350` independent points (50/class) |

### Tier 2 Empirical Change vs. 2032 Projection (Extended `2,886.73 km2` Basin Box)

| Land-Cover Class | 2018 (km2) | 2022 Drought (km2) | 2026 (km2) | Net Change 2018-2026 | Audit Finding vs. 2032 Trend |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Water Body** | 2.27 | 3.00 | 4.86 | `+2.59 km2 (+114.10%)` | Divergent (canal/delta water pulse) |
| **Garden / Orchard** | 574.95 | 600.38 | 638.19 | `+63.24 km2 (+11.00%)` | Strongly divergent (replaced annual crops despite `-6.1%` projected shrinkage) |
| **Bare Lands** | 650.10 | 657.63 | 617.87 | `-32.23 km2 (-4.96%)` | Consistent net decline after 2022 drought peak |
| **Agriculture (Annual Crops)** | 342.12 | 313.11 | 312.34 | `-29.78 km2 (-8.70%)` | Consistent (converted toward orchards and built-up area) |
| **Range Lands** | 151.40 | 99.83 | 163.85 | `+12.45 km2 (+8.22%)` | Divergent (`-34.06%` drop in 2022, `+64.13%` rebound by 2026) |
| **Salt Marsh / Flats** | 1,014.34 | 1,008.33 | 980.47 | `-33.87 km2 (-3.34%)` | Divergent (wetting/buffering at southern delta margin) |
| **Built-Up Area** | 151.55 | 204.43 | 169.15 | `+17.60 km2 (+11.61%)` | Consistent net trend (2022 peak reflects dry bare-soil SWIR confusion) |
| **Total Basin Box** | **2,886.73** | **2,886.71*** | **2,886.73** | **0.00 km2** | Mass-conserved extent |

*\*The `0.02 km2` rounding offset in 2022 (`2,886.71` vs. `2,886.73 km2`) reflects independent two-decimal rounding of individual class areas.*

**2026 Class-Level Accuracy (PA / UA, 350 Stratified Points):** Water Body `98.0% / 96.0%`, Garden/Orchard `92.0% / 92.0%`, Bare Lands `82.7% / 86.0%`, Agriculture `86.3% / 88.0%`, Range Lands `88.0% / 88.0%`, Salt Marsh/Flats `92.0% / 92.0%`, Built-Up Area `93.8% / 90.0%`.

---

## Repository Contents

- `scripts/gee_app_split_panel_2018_vs_2026.js` - Complete reproducible Google Earth Engine (JavaScript API) classification pipeline (2018, 2022, and 2026) and split-panel swipe viewer published as a 1-click GEE Web App.
- `data/` - Public transition tables (`Table_01`, `Table_02`, `Table_03`), area chart CSV, and methodology notes.
- `figures/` - 2032 projection map, 2018/2022/2026 classified maps, 2026 false-color NIR-R-G composite, and area bar chart (PNG and SVG).

---

## How to Run the Google Earth Engine Script

All code runs exclusively in the **Google Earth Engine JavaScript API** with public optical datasets (`COPERNICUS/S2_SR_HARMONIZED` and `USGS/SRTMGL1_003`). No local software installation is needed.

1. **Quick inspection (no account needed):** Click the [Interactive GEE Web App](https://gen-lang-client-0825000610.projects.earthengine.app/view/lake-urmia-lulc-audit) link above to swipe between 2018, 2022, and 2026 layers.
2. **Full reproducibility (free GEE account):**
   - Open [code.earthengine.google.com](https://code.earthengine.google.com/).
   - Create a new script file, copy the contents of `scripts/gee_app_split_panel_2018_vs_2026.js`, and paste it into the editor.
   - Click **Run**. The script filters July 1 to August 31 (`<10%` cloud cover), applies the Sentinel-2 Scene Classification Layer mask (SCL classes 3, 8, 9, and 10), scales reflectance by `1e-4`, builds median composites, computes NDVI, NDWI, NDBI, SI, four-band brightness (`BRIGHT`), and SRTM slope, and applies the top-down 7-class decision tree across the `2,886.73 km2` bounding box.

---

## Citation

### Dataset & Code (CERN/Zenodo)

Plain text:
> Rahimi, A. (2026). *Multi-Decadal Satellite Earth Observation and CA-Markov Transition Benchmark: Southern Lake Urmia and Miandoab Basin (1984-2032)* [Data set & Google Earth Engine code]. Zenodo (CERN). https://doi.org/10.5281/zenodo.24248109

BibTeX:
```bibtex
@dataset{rahimi_2026_zenodo_24248109,
  author       = {Rahimi, Arezoo},
  title        = {Multi-Decadal Satellite Earth Observation and CA-Markov Transition Benchmark: Southern Lake Urmia and Miandoab Basin (1984-2032)},
  month        = nov,
  year         = 2026,
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.24248109},
  url          = {[https://doi.org/10.5281/zenodo.24248109](https://doi.org/10.5281/zenodo.24248109)}
}
```

### Companion Manuscript (Submitted)

> Rahimi, A. (2026). Auditing Cellular Automata-Markov (CA-Markov) Land-Cover Projections Under Non-Stationary Hydro-Climatic Regimes: A 42-Year Multi-Sensor Earth Observation Benchmark and Mid-Term Hindcast (1984-2026) in the Southern Lake Urmia Basin. Manuscript submitted to *Applied Geomatics* (Springer Nature), November 26, 2026 (Research Square *In Review* preprint opt-in).

---

## License

This repository and all included scripts, tables, documentation, and map previews are released under the **Creative Commons Attribution 4.0 International (CC BY 4.0)** license, matching the CERN/Zenodo archive (`https://doi.org/10.5281/zenodo.24248109`). See [LICENSE](LICENSE) for details.
