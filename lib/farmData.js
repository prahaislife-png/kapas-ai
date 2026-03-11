// Simulated satellite data — replace each field with real API call later
// Farmonaut → ndvi, evi, wi, sm, area, cropType, health, satDate
// Open-Meteo → r30, r90, lst
// India-WRIS → gw
// ISRIC SoilGrids → soil type

export function simFarmData(lat, lng) {
  const s = Math.abs(Math.sin(lat * 127.3 + lng * 311.7) * 10000);
  const r = (a, b) => a + ((s * 9301 + 49297) % 233280) / 233280 * (b - a);

  const ndvi = +r(0.27, 0.73).toFixed(3);
  const evi  = +(ndvi * r(0.76, 0.94)).toFixed(3);
  const sm   = +r(17, 55).toFixed(1);
  const area = +r(1.1, 7.4).toFixed(2);
  const r30  = +r(10, 90).toFixed(1);
  const r90  = +r(55, 285).toFixed(1);
  const lst  = +r(27, 43).toFixed(1);
  const trend = +r(-0.13, 0.11).toFixed(3);
  const wi   = +r(0.10, 0.51).toFixed(3);
  const yld  = +r(4.0, 20.0).toFixed(1);
  const davg = +(ndvi + r(-0.09, 0.09)).toFixed(3);
  const gw   = +r(4.0, 19.0).toFixed(1);

  const cropType = ndvi > 0.55 ? 'Cotton (Bt)'
    : ndvi > 0.39 ? 'Soybean'
    : ndvi > 0.28 ? 'Wheat / Jowar'
    : 'Fallow';

  const cropTypeHindi = ndvi > 0.55 ? 'कपास (बीटी)'
    : ndvi > 0.39 ? 'सोयाबीन'
    : ndvi > 0.28 ? 'गेहूँ / ज्वार'
    : 'परती ज़मीन';

  const irrigation = sm > 36 ? 'Irrigated' : 'Rain-fed';
  const health = ndvi > 0.56 ? 'Good' : ndvi > 0.42 ? 'Moderate' : 'Stressed';

  const satDate = new Date(Date.now() - r(1, 6) * 86400000)
    .toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  return { ndvi, evi, sm, area, r30, r90, lst, trend, wi, yld, davg, gw,
           cropType, cropTypeHindi, irrigation, health, satDate };
}

export function calcRisk(d) {
  let s = 100;
  if (d.ndvi < 0.30) s -= 30; else if (d.ndvi < 0.45) s -= 15; else if (d.ndvi < 0.55) s -= 5;
  if (d.trend < -0.08) s -= 20; else if (d.trend < -0.04) s -= 10;
  if (d.sm < 22) s -= 18; else if (d.sm < 30) s -= 8;
  if (d.r30 < 20) s -= 12; else if (d.r30 < 35) s -= 5;
  if (d.lst > 38) s -= 10; else if (d.lst > 35) s -= 4;
  return Math.max(8, Math.min(97, Math.round(s)));
}

export function riskMeta(sc) {
  if (sc >= 70) return { label: 'LOW RISK',      color: '#3D6B35' };
  if (sc >= 45) return { label: 'MODERATE RISK', color: '#9B6B1A' };
  return               { label: 'HIGH RISK',     color: '#8B3A2A' };
}

// Sample data used for demo modals — Latur District cotton farm
export const SAMPLE_DATA = {
  locName: 'Narayanpur, Latur District, Maharashtra',
  satDate: '08 Jun 2025',
  reportId: 'KAP-4F9A2B1E',
  lat: 17.82340, lng: 76.56180,
  ndvi: 0.481, evi: 0.442, wi: 0.289,
  sm: 28.4, r30: 42.5, r90: 148.2, lst: 34.2,
  yld: 11.2, gw: 8.7, area: '3.40',
  davg: 0.522, trend: -0.031,
  cropType: 'Cotton (Bt)', cropTypeHindi: 'कपास (बीटी)',
  irrigation: 'Rain-fed', health: 'Moderate',
  score: 62,
  // English
  cropSummary: 'Crop is showing moderate greenness with NDVI at 0.481, slightly below district average of 0.522. A declining trend of -0.031 over 30 days indicates mild stress, likely heat-related.',
  waterSummary: 'Soil moisture at 28.4% is adequate but approaching lower threshold for cotton. The 30-day rainfall of 42.5mm is below seasonal normal for June in this region.',
  comparisonNote: 'This farm is performing 8% below district NDVI average, indicating below-average crop health relative to neighbours.',
  flags: ['NDVI declining 3.1% over 30 days — mild vegetation stress', 'Rainfall 30d below seasonal average for this district', 'Groundwater at 8.7m — approaching critical depth for rain-fed farms'],
  flagLevels: ['amber', 'amber', 'amber'],
  incomeRange: '₹38,000 – ₹54,000',
  seasonOutlook: 'Farm is in moderate stress with below-average vegetation health and mild downward NDVI trend; soil moisture remains within acceptable range.',
  // Hindi
  cropStatusHindi: 'आपकी कपास की फसल अभी ठीक-ठाक दिखती है, लेकिन इलाके के औसत से थोड़ी पीछे है। पिछले एक महीने में हरियाली में हल्की कमी आई है जो गर्मी या पानी की कमी से हो सकती है।',
  waterStatusHindi: 'ज़मीन में नमी 28% है जो ठीक है, लेकिन कपास के लिए और पानी की ज़रूरत हो सकती है। पिछले 30 दिनों में बारिश सामान्य से कम हुई है।',
  mainSamasya: 'बारिश और हरियाली दोनों में हल्की कमी — फसल की नियमित देखरेख करें।',
  khetKiHalat: 'ठीक-ठाक',
  khetKiHalatMsg: 'आपके खेत की हालत अभी ठीक-ठाक है लेकिन कुछ बातों पर ध्यान देना ज़रूरी है। पिछले 30 दिनों में हरियाली थोड़ी कम हुई है और बारिश भी सामान्य से कम है। अभी से सतर्क रहें और फसल की नियमित निगरानी करें।',
  incomeHindi: '₹38,000 से ₹54,000 के बीच',
};
