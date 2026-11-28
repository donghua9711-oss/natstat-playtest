// data.js — every figure AngkaNusa shows, in one place, each with its source
// and year. Views render only from here, so a number can never disagree with
// itself between pages. Population and GDP headlines are World Bank World
// Development Indicators (2024); welfare rates are BPS (Statistics
// Indonesia); province populations are BPS mid-2025 estimates with BPS land
// areas; long population history is World Bank / UN, the 2045 point is the
// BPS long-form projection.

export const META = {
  country: 'Indonesia',
  capital: 'Jakarta',
  futureCapital: 'Nusantara, East Kalimantan — being built as the future capital under Law 3/2022',
  provinces: 38,
  landAreaKm2: 1890180,
  islands: 17508,
};

// The five figures on the cover strip. `note` is the source line printed
// under each figure on the site.
export const HEADLINES = [
  { label: 'People', value: '283.5 million', note: 'Population · World Bank, 2024' },
  { label: 'Economy', value: 'US$1.40 trillion', note: 'GDP, current prices · World Bank, 2024' },
  { label: 'Per person', value: 'US$4,925', note: 'GDP per capita · World Bank, 2024' },
  { label: 'Provinces', value: '38', note: 'First-level regions · BPS, 2025' },
  { label: 'Islands', value: '17,508', note: 'Islands in the archipelago · Government of Indonesia' },
];

// Population, millions, World Bank / UN estimates (decennial points + 2024).
export const POPULATION_SERIES = [
  { year: 1960, value: 87.8 },
  { year: 1970, value: 114.8 },
  { year: 1980, value: 147.5 },
  { year: 1990, value: 181.4 },
  { year: 2000, value: 211.5 },
  { year: 2010, value: 244.0 },
  { year: 2020, value: 274.8 },
  { year: 2024, value: 283.5 },
];
export const POPULATION_2045 = { year: 2045, value: 324.1, note: 'BPS long-form projection' };

// Generations in the 2020 census, share of population (BPS, Census 2020).
export const GENERATIONS = [
  { name: 'Generation Z (born 1997–2012)', share: 27.94 },
  { name: 'Millennials (born 1981–1996)', share: 25.87 },
  { name: 'Generation X (born 1965–1980)', share: 21.88 },
  { name: 'Baby boomers (born 1946–1964)', share: 11.56 },
  { name: 'Post-Gen Z (born 2013–2020)', share: 10.88 },
  { name: 'Pre-boomers (born before 1946)', share: 1.87 },
];

// Broad age bands, share of population (World Bank, 2024).
export const AGE_BANDS = [
  { name: 'Age 0–14', share: 24.6 },
  { name: 'Age 15–64', share: 68.1 },
  { name: 'Age 65 and over', share: 7.3 },
];

// People indicators, each rendered with its source line.
export const PEOPLE_FACTS = [
  { label: 'Median age', value: '30.1 years', note: 'UN World Population Prospects, 2024' },
  { label: 'Life expectancy', value: '71.3 years', note: 'World Bank, 2024' },
  { label: 'Urban population', value: '58.8%', note: 'World Bank, 2024' },
  { label: 'Fertility rate', value: '2.1 children per woman', note: 'World Bank, 2023' },
  { label: 'Population growth', value: '0.81% a year', note: 'World Bank, 2024' },
  { label: 'Internet users', value: '72.8% of people', note: 'World Bank, 2024' },
];

// Urban share of population, percent (World Bank).
export const URBAN_SERIES = [
  { year: 1960, value: 14.6 },
  { year: 1970, value: 17.1 },
  { year: 1980, value: 22.1 },
  { year: 1990, value: 30.6 },
  { year: 2000, value: 42.0 },
  { year: 2010, value: 49.9 },
  { year: 2020, value: 56.6 },
  { year: 2024, value: 58.8 },
];

// GDP, current US$ billions, and GDP per capita, current US$ (World Bank).
export const GDP_SERIES = [
  { year: 2014, gdp: 890.8, perCapita: 3492 },
  { year: 2015, gdp: 860.7, perCapita: 3331 },
  { year: 2016, gdp: 931.9, perCapita: 3563 },
  { year: 2017, gdp: 1015.6, perCapita: 3837 },
  { year: 2018, gdp: 1042.2, perCapita: 3894 },
  { year: 2019, gdp: 1119.1, perCapita: 4135 },
  { year: 2020, gdp: 1059.3, perCapita: 3870 },
  { year: 2021, gdp: 1186.5, perCapita: 4287 },
  { year: 2022, gdp: 1319.1, perCapita: 4730 },
  { year: 2023, gdp: 1371.2, perCapita: 4870 },
  { year: 2024, gdp: 1396.3, perCapita: 4925 },
];

// The five largest industries, share of GDP (BPS, 2024); the rest is grouped.
export const GDP_SECTORS = [
  { name: 'Manufacturing', share: 18.98 },
  { name: 'Wholesale & retail trade', share: 13.1 },
  { name: 'Agriculture, forestry & fishing', share: 12.61 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 9.15 },
  { name: 'All other industries', share: 36.26 },
];

export const ECONOMY_FACTS = [
  { label: 'Growth', value: '5.03% in 2024', note: 'Real GDP growth · World Bank, 2024' },
  { label: 'Inflation', value: '1.57%', note: 'Consumer prices, Dec 2024 y/y · BPS' },
  { label: 'Open unemployment', value: '4.91%', note: 'BPS labour force survey, Aug 2024' },
  { label: 'Exports', value: '22.2% of GDP', note: 'Goods & services · World Bank, 2024' },
  { label: 'Imports', value: '20.4% of GDP', note: 'Goods & services · World Bank, 2024' },
  { label: 'Foreign direct investment', value: 'US$24.2 billion', note: 'Net inflows · World Bank, 2024' },
];

// Inflation, December year-on-year, percent (BPS).
export const INFLATION_SERIES = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate, August, percent (BPS).
export const UNEMPLOYMENT_SERIES = [
  { year: 2019, value: 5.23 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Poverty rate, March, percent of population under the national line (BPS).
export const POVERTY_SERIES = [
  { year: 2000, value: 19.14 },
  { year: 2005, value: 15.97 },
  { year: 2010, value: 13.33 },
  { year: 2015, value: 11.22 },
  { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

// Internet users, percent of population (World Bank).
export const INTERNET_SERIES = [
  { year: 2010, value: 10.9 },
  { year: 2015, value: 22.0 },
  { year: 2020, value: 53.7 },
  { year: 2024, value: 72.8 },
];

export const WELFARE_FACTS = [
  { label: 'Poverty rate', value: '9.03%', note: '25.22 million people · BPS, March 2024' },
  { label: 'Inequality (Gini)', value: '0.379', note: 'Expenditure Gini ratio · BPS, March 2024' },
  { label: 'Working-age share', value: '68.1%', note: 'Age 15–64 · World Bank, 2024' },
];

// The seven geographical units BPS uses, population in millions (BPS,
// mid-2025 estimates) — the Regions view's summary table.
export const REGIONS = [
  { name: 'Java', population: 158.08 },
  { name: 'Sumatra', population: 62.26 },
  { name: 'Sulawesi', population: 21.04 },
  { name: 'Kalimantan', population: 17.95 },
  { name: 'Bali & Nusa Tenggara', population: 15.94 },
  { name: 'Papua', population: 5.82 },
  { name: 'Maluku', population: 3.34 },
];

// All 38 provinces: capital, geographical unit, land area (km²), population
// (BPS mid-2025 estimate) and the density the BPS table derives from them.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', unit: 'Sumatra', area: 56835, pop: 5626000, density: 99 },
  { name: 'North Sumatra', capital: 'Medan', unit: 'Sumatra', area: 72438, pop: 15785800, density: 218 },
  { name: 'West Sumatra', capital: 'Padang', unit: 'Sumatra', area: 42108, pop: 5914300, density: 140 },
  { name: 'Riau', capital: 'Pekanbaru', unit: 'Sumatra', area: 89901, pop: 6811200, density: 76 },
  { name: 'Jambi', capital: 'Jambi', unit: 'Sumatra', area: 49023, pop: 3768500, density: 77 },
  { name: 'South Sumatra', capital: 'Palembang', unit: 'Sumatra', area: 86772, pop: 8928500, density: 103 },
  { name: 'Bengkulu', capital: 'Bengkulu', unit: 'Sumatra', area: 20122, pop: 2138000, density: 106 },
  { name: 'Lampung', capital: 'Bandar Lampung', unit: 'Sumatra', area: 33571, pop: 9522900, density: 284 },
  { name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', unit: 'Sumatra', area: 16690, pop: 1550800, density: 93 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', unit: 'Sumatra', area: 8170, pop: 2213500, density: 268 },
  { name: 'Jakarta', capital: 'Jakarta', unit: 'Java', area: 662, pop: 10678000, density: 16155 },
  { name: 'West Java', capital: 'Bandung', unit: 'Java', area: 37053, pop: 50759000, density: 1370 },
  { name: 'Central Java', capital: 'Semarang', unit: 'Java', area: 34347, pop: 38233900, density: 1113 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', unit: 'Java', area: 3170, pop: 3781500, density: 1193 },
  { name: 'East Java', capital: 'Surabaya', unit: 'Java', area: 48056, pop: 42089300, density: 876 },
  { name: 'Banten', capital: 'Serang', unit: 'Java', area: 9356, pop: 12537400, density: 1341 },
  { name: 'Bali', capital: 'Denpasar', unit: 'Bali & Nusa Tenggara', area: 5583, pop: 4461300, density: 798 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', unit: 'Bali & Nusa Tenggara', area: 19632, pop: 5731100, density: 291 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', unit: 'Bali & Nusa Tenggara', area: 46378, pop: 5742600, density: 124 },
  { name: 'West Kalimantan', capital: 'Pontianak', unit: 'Kalimantan', area: 147018, pop: 5766000, density: 39 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', unit: 'Kalimantan', area: 153430, pop: 2845000, density: 19 },
  { name: 'South Kalimantan', capital: 'Banjarbaru', unit: 'Kalimantan', area: 37125, pop: 4323300, density: 116 },
  { name: 'East Kalimantan', capital: 'Samarinda', unit: 'Kalimantan', area: 126952, pop: 4267600, density: 34 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', unit: 'Kalimantan', area: 69901, pop: 749400, density: 11 },
  { name: 'North Sulawesi', capital: 'Manado', unit: 'Sulawesi', area: 14488, pop: 2721400, density: 188 },
  { name: 'Central Sulawesi', capital: 'Palu', unit: 'Sulawesi', area: 61497, pop: 3156100, density: 51 },
  { name: 'South Sulawesi', capital: 'Makassar', unit: 'Sulawesi', area: 45324, pop: 9563100, density: 211 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', unit: 'Sulawesi', area: 36139, pop: 2836700, density: 78 },
  { name: 'Gorontalo', capital: 'Gorontalo', unit: 'Sulawesi', area: 12025, pop: 1242200, density: 103 },
  { name: 'West Sulawesi', capital: 'Mamuju', unit: 'Sulawesi', area: 16591, pop: 1525300, density: 92 },
  { name: 'Maluku', capital: 'Ambon', unit: 'Maluku', area: 46134, pop: 1970600, density: 43 },
  { name: 'North Maluku', capital: 'Sofifi', unit: 'Maluku', area: 31466, pop: 1373800, density: 42 },
  { name: 'Papua', capital: 'Jayapura', unit: 'Papua', area: 81383, pop: 1073600, density: 13 },
  { name: 'West Papua', capital: 'Manokwari', unit: 'Papua', area: 60309, pop: 587600, density: 10 },
  { name: 'South Papua', capital: 'Merauke', unit: 'Papua', area: 117859, pop: 549700, density: 5 },
  { name: 'Central Papua', capital: 'Nabire', unit: 'Papua', area: 61080, pop: 1492300, density: 24 },
  { name: 'Highland Papua', capital: 'Jayawijaya', unit: 'Papua', area: 52509, pop: 1484900, density: 29 },
  { name: 'Southwest Papua', capital: 'Sorong', unit: 'Papua', area: 39103, pop: 636400, density: 16 },
];

// The full source list for the About & Sources view (names and years as
// text — the site loads nothing from anywhere).
export const SOURCES = [
  { name: 'World Bank — World Development Indicators', detail: 'Population, GDP, GDP per capita, urban share, age bands, trade shares, FDI, life expectancy, fertility, internet users. Mostly 2024, retrieved November 2026.' },
  { name: 'BPS — Statistics Indonesia (Badan Pusat Statistik)', detail: 'Poverty and Gini (March 2024), open unemployment (August 2024), consumer-price inflation (December 2024), industry shares of GDP (2024), generation shares (Census 2020), province populations (mid-2025 estimates) and land areas.' },
  { name: 'UN — World Population Prospects 2024', detail: 'Median age and the long population history behind the World Bank series.' },
  { name: 'BPS — Long-form census projection', detail: 'The 2045 population point (324.1 million) on the Trends view.' },
];
