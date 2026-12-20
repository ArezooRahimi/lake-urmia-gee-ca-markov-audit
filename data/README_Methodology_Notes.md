# Multi-Decadal Satellite Earth Observation & CA-Markov Transition Benchmark: Southern Lake Urmia / Miandoab Basin (1984–2032)

**Author:** Arezoo Rahimi (M.Sc. in Land Use Planning, University of Tabriz)  
**ORCID:** https://orcid.org/0000-0002-4442-9453  

## Dataset Description
This open-science geospatial benchmark provides the harmonized multi-sensor land-use/land-cover (LULC) transition tables, Object-Based Image Analysis (OBIA) segmentation parameters, spectral/salinity index thresholds, and Cellular Automata–Markov (CA-Markov) 2032 projections across 1,277 km² of the Miandoab Township / Zarrinehrud River Delta in the southern Lake Urmia basin.

## Methodological Parameters
* **Sensors Harmonized:** Landsat 5 TM (1984, 1994), Landsat 7 ETM+ (2004), 15m pan-sharpened Landsat 8 OLI (2014, 2018), 10m SPOT-5 (2005), 10m Sentinel-2A (2017/2018), and 30m SRTM/ASTER DEM.
* **Radiometric Calibration:** Chavez Dark-Object Subtraction (DOS) in ENVI 5.1.
* **OBIA Segmentation (eCognition Developer 9.1):** Two-tier Multiresolution Segmentation (Scale = 10, Shape = 0.2, Compactness = 0.5 for 30m TM/ETM+; Scale = 170, Shape = 0.3, Compactness = 0.5 for 15m OLI) integrating Fuzzy Logic, Nearest Neighbor, Haralick GLCM textures (Entropy, Contrast, Correlation, Mean), and 9 spectral/salinity indices (NDVI, GNDVI, SLAVI, MNDWI, NDBI, SBI, SI1–SI3).
* **Validation:** 93.0% Overall Accuracy (Kappa = 0.91) verified across 22,511 stratified ground-truth reference pixels; CA-Markov hindcast validated against 2018 reference maps (89.0% OA, Kappa = 0.8770) and simulated to 2032 in TerrSet.
