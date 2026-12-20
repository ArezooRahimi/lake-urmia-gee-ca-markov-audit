// =========================================================================
// Southern Lake Urmia & Miandoab Basin: 2018 vs. 2026 Split-Panel Viewer
// Optical Earth Observation Mid-Term Hindcast Audit (Google Earth Engine JS)
// Author: Arezoo Rahimi | ORCID: https://orcid.org/0000-0002-4442-9453
// Dataset DOI: https://doi.org/10.5281/zenodo.24248109
// License: CC BY 4.0
// =========================================================================

// 1. Study Area Bounding Box (45.60E-46.28E, 36.83N-37.26N; ~2,886.73 km2)
var aoi = ee.Geometry.Rectangle([45.60, 36.83, 46.28, 37.26], null, false);

// 2. Terrain Slope (degrees) from 30 m SRTM DEM
var dem = ee.Image('USGS/SRTMGL1_003');
var slope = ee.Terrain.slope(dem).clip(aoi).rename('SLOPE');

// 3. Cloud/Shadow Mask Using Sentinel-2 Scene Classification Layer (SCL)
// Masks classes: 3 (cloud shadow), 8 (cloud med prob), 9 (cloud high prob), 10 (cirrus)
function maskS2SCL(img) {
  var scl = img.select('SCL');
  var mask = scl.neq(3)
    .and(scl.neq(8))
    .and(scl.neq(9))
    .and(scl.neq(10));
  return img.select(['B2', 'B3', 'B4', 'B8', 'B11'])
    .updateMask(mask)
    .multiply(0.0001)
    .copyProperties(img, ['system:time_start']);
}

// 4. Build July 1 - August 31 Median Composite (<10% Scene Cloud Cover)
// Note: ee.Filter date end is exclusive, so '-09-01' includes August 31.
function getSummerComposite(year) {
  return ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
    .filterBounds(aoi)
    .filterDate(year + '-07-01', year + '-09-01')
    .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 10))
    .map(maskS2SCL)
    .median()
    .clip(aoi);
}

// 5. Hierarchical Top-Down 7-Class Decision Tree (Calibrated to 2018 Baseline)
// Priority order (top to bottom):
//   1: Water Body          -> NDWI > 0.05
//   6: Salt Marsh / Flats  -> SI > 0.24 AND BRIGHT > 0.22 AND NDVI < 0.15
//   7: Built-Up Area       -> NDBI > 0.10 AND NDVI < 0.22 AND slope < 6
//   2: Garden / Orchard    -> NDVI > 0.48 AND slope < 8
//   4: Agriculture (Crops) -> 0.26 < NDVI <= 0.48 AND slope < 10
//   5: Range Lands         -> slope >= 6 AND 0.12 <= NDVI <= 0.30
//   3: Bare Lands          -> Remaining unassigned pixels
// Applied from lowest to highest priority so top rules always take precedence.
function classifyLULC(img) {
  var ndvi = img.normalizedDifference(['B8', 'B4']).rename('NDVI');
  var ndwi = img.normalizedDifference(['B3', 'B8']).rename('NDWI');
  var ndbi = img.normalizedDifference(['B11', 'B8']).rename('NDBI');
  var si = img.select('B3').multiply(img.select('B4')).sqrt().rename('SI');
  var bright = img.expression(
    '(B2 + B3 + B4 + B8) / 4',
    {
      B2: img.select('B2'),
      B3: img.select('B3'),
      B4: img.select('B4'),
      B8: img.select('B8')
    }
  ).rename('BRIGHT');

  var lulc = ee.Image(3).clip(aoi); // Default: 3 = Bare Lands
  lulc = lulc.where(slope.gte(6).and(ndvi.gte(0.12)).and(ndvi.lte(0.30)), 5);
  lulc = lulc.where(ndvi.gt(0.26).and(ndvi.lte(0.48)).and(slope.lt(10)), 4);
  lulc = lulc.where(ndvi.gt(0.48).and(slope.lt(8)), 2);
  lulc = lulc.where(ndbi.gt(0.10).and(ndvi.lt(0.22)).and(slope.lt(6)), 7);
  lulc = lulc.where(si.gt(0.24).and(bright.gt(0.22)).and(ndvi.lt(0.15)), 6);
  lulc = lulc.where(ndwi.gt(0.05), 1);

  return lulc.toByte().rename('LULC');
}

// 6. Generate Optical Composites and 7-Class Maps (2018, 2022, 2026)
var s2_2018 = getSummerComposite('2018');
var s2_2022 = getSummerComposite('2022');
var s2_2026 = getSummerComposite('2026');

var lulc_2018 = classifyLULC(s2_2018);
var lulc_2022 = classifyLULC(s2_2022);
var lulc_2026 = classifyLULC(s2_2026);

// 7. Visualization Parameters (Matches Manuscript Figures 1-2)
var lulcVis = {
  min: 1,
  max: 7,
  palette: [
    '1f78b4', // 1: Water Body (blue)
    '1b7837', // 2: Garden / Orchard (dark green)
    'b5895a', // 3: Bare Lands (brown)
    '91cf60', // 4: Agriculture (light green)
    '8e9b3a', // 5: Range Lands (olive green)
    'f4a6c1', // 6: Salt Marsh / Flats (pink)
    'ffd92f'  // 7: Built-Up Area (yellow)
  ]
};

var trueColorVis = {bands: ['B4', 'B3', 'B2'], min: 0.03, max: 0.35, gamma: 1.15};
var falseColorVis = {bands: ['B8', 'B4', 'B3'], min: 0.03, max: 0.45, gamma: 1.1};

// Lookup Dictionary for Interactive Dropdown Menus
var layerOptions = {
  '2018 LULC (7-Class Baseline)': {img: lulc_2018, vis: lulcVis},
  '2022 LULC (Drought Year)':     {img: lulc_2022, vis: lulcVis},
  '2026 LULC (Mid-Term Audit)':   {img: lulc_2026, vis: lulcVis},
  '2018 Sentinel-2 True Color':   {img: s2_2018,   vis: trueColorVis},
  '2022 Sentinel-2 True Color':   {img: s2_2022,   vis: trueColorVis},
  '2026 Sentinel-2 True Color':   {img: s2_2026,   vis: trueColorVis},
  '2026 False Color (NIR-R-G)':   {img: s2_2026,   vis: falseColorVis}
};

// 8. Build Linked Split-Panel Swipe Viewer
var leftMap = ui.Map();
var rightMap = ui.Map();

leftMap.setControlVisibility({all: false, zoomControl: true, scaleControl: true});
rightMap.setControlVisibility({all: false, scaleControl: true, mapTypeControl: true});

var outline = ee.Image().byte().paint({
  featureCollection: ee.FeatureCollection([ee.Feature(aoi)]),
  color: 1,
  width: 2
});

var currentOpacity = 0.90;

function updateMapLayer(map, label, key) {
  var item = layerOptions[key];
  map.layers().set(0, ui.Map.Layer(item.img, item.vis, key, true, currentOpacity));
  map.layers().set(1, ui.Map.Layer(outline, {palette: ['111111']}, 'Study Area Boundary', true));
  label.setValue(key);
}

// Title + Selector Widgets (Left Panel)
var leftTitle = ui.Label('2018 LULC (7-Class Baseline)', {
  fontWeight: 'bold', fontSize: '12px', margin: '0 0 4px 0', color: '#1b262c'
});
var leftSelect = ui.Select({
  items: Object.keys(layerOptions),
  value: '2018 LULC (7-Class Baseline)',
  style: {width: '210px', margin: '0'},
  onChange: function(key) { updateMapLayer(leftMap, leftTitle, key); }
});
var leftPanel = ui.Panel({
  widgets: [ui.Label('LEFT PANEL', {fontSize: '10px', color: '#555555', margin: '0'}), leftTitle, leftSelect],
  style: {position: 'top-left', padding: '6px 8px', backgroundColor: 'rgba(255,255,255,0.92)'}
});

// Title + Selector Widgets (Right Panel)
var rightTitle = ui.Label('2026 LULC (Mid-Term Audit)', {
  fontWeight: 'bold', fontSize: '12px', margin: '0 0 4px 0', color: '#1b262c'
});
var rightSelect = ui.Select({
  items: Object.keys(layerOptions),
  value: '2026 LULC (Mid-Term Audit)',
  style: {width: '210px', margin: '0'},
  onChange: function(key) { updateMapLayer(rightMap, rightTitle, key); }
});
var rightPanel = ui.Panel({
  widgets: [ui.Label('RIGHT PANEL', {fontSize: '10px', color: '#555555', margin: '0'}), rightTitle, rightSelect],
  style: {position: 'top-right', padding: '6px 8px', backgroundColor: 'rgba(255,255,255,0.92)'}
});

// Compact Info Card + Opacity Control (Bottom-Left)
var infoPanel = ui.Panel({
  style: {
    position: 'bottom-left',
    padding: '8px 10px',
    width: '275px',
    backgroundColor: 'rgba(255,255,255,0.92)'
  }
});
infoPanel.add(ui.Label('Lake Urmia / Miandoab Audit (2018-2026)', {
  fontWeight: 'bold', fontSize: '12px', margin: '0 0 3px 0'
}));
infoPanel.add(ui.Label('Harmonized Sentinel-2 (July-Aug) + 30 m SRTM DEM\n2026 Accuracy: 90.29% OA | Kappa = 0.8867 (n = 350)', {
  fontSize: '10.5px', whiteSpace: 'pre', margin: '0 0 4px 0', color: '#333333'
}));
infoPanel.add(ui.Label('Layer opacity:', {fontSize: '10.5px', margin: '2px 0 0 0'}));
var opacitySlider = ui.Slider({
  min: 0.3,
  max: 1.0,
  value: 0.90,
  step: 0.05,
  style: {width: '245px', margin: '2px 0 4px 0'},
  onChange: function(val) {
    currentOpacity = val;
    leftMap.layers().get(0).setOpacity(val);
    rightMap.layers().get(0).setOpacity(val);
  }
});
infoPanel.add(opacitySlider);
infoPanel.add(ui.Label('Arezoo Rahimi (CC BY 4.0) | Zenodo DOI:', {
  fontSize: '10px', margin: '2px 0 0 0', color: '#444444'
}));
infoPanel.add(ui.Label('doi.org/10.5281/zenodo.24248109', {
  fontSize: '10px', margin: '0', color: '#1a5276'
}, 'https://doi.org/10.5281/zenodo.24248109'));
infoPanel.add(ui.Label('github.com/ArezooRahimi/lake-urmia-gee-ca-markov-audit', {
  fontSize: '10px', margin: '2px 0 0 0', color: '#1a5276'
}, 'https://github.com/ArezooRahimi/lake-urmia-gee-ca-markov-audit'));

// Legend Panel (Bottom-Right)
var legend = ui.Panel({
  style: {
    position: 'bottom-right',
    padding: '8px 10px',
    backgroundColor: 'rgba(255,255,255,0.92)'
  }
});
legend.add(ui.Label('7-Class LULC Legend', {
  fontWeight: 'bold', fontSize: '11.5px', margin: '0 0 4px 0'
}));

var legendItems = [
  ['#1f78b4', '1. Water Body'],
  ['#1b7837', '2. Garden / Orchard (+11.00%)'],
  ['#b5895a', '3. Bare Lands (-4.96%)'],
  ['#91cf60', '4. Agriculture (-8.70%)'],
  ['#8e9b3a', '5. Range Lands (+8.22%)'],
  ['#f4a6c1', '6. Salt Marsh / Flats (-3.34%)'],
  ['#ffd92f', '7. Built-Up Area (+11.61%)']
];

legendItems.forEach(function(entry) {
  var swatch = ui.Label('', {
    backgroundColor: entry[0],
    padding: '7px',
    margin: '0 6px 2px 0',
    border: '1px solid #555555'
  });
  var text = ui.Label(entry[1], {fontSize: '10.5px', margin: '1px 0 2px 0'});
  legend.add(ui.Panel([swatch, text], ui.Panel.Layout.Flow('horizontal')));
});

// Initialize Default View (Left = 2018 LULC, Right = 2026 LULC)
updateMapLayer(leftMap, leftTitle, '2018 LULC (7-Class Baseline)');
updateMapLayer(rightMap, rightTitle, '2026 LULC (Mid-Term Audit)');

leftMap.add(leftPanel);
leftMap.add(infoPanel);
rightMap.add(rightPanel);
rightMap.add(legend);

var linker = ui.Map.Linker([leftMap, rightMap]);
var splitPanel = ui.SplitPanel({
  firstPanel: leftMap,
  secondPanel: rightMap,
  orientation: 'horizontal',
  wipe: true,
  style: {stretch: 'both'}
});

ui.root.widgets().reset([splitPanel]);
leftMap.centerObject(aoi, 10);
