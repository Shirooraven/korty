export const NAV = [
  { to: '/', label: 'Főoldal' },
  { to: '/hidratalas', label: 'Miért fontos?' },
  { to: '/okoskulacs', label: 'Okoskulacs' },
  { to: '/adatok', label: 'Szokások és adatok' },
  { to: '/piackutatas', label: 'Piackutatás' },
  { to: '/gyik', label: 'GYIK' },
] as const;

export const SOURCES = {
  nhanesData: { label: 'CDC/NHANES 2021–2023 – étrendi adatok', href: 'https://wwwn.cdc.gov/nchs/nhanes/search/datapage.aspx?Component=Dietary&Cycle=2021-2023' },
  nhanesDoc: { label: 'DR1TOT_L dokumentáció és változóleírások', href: 'https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2021/DataFiles/DR1TOT_L.htm' },
  nhanesWeights: { label: 'NHANES súlyozási útmutató', href: 'https://wwwn.cdc.gov/nchs/nhanes/tutorials/Weighting.aspx' },
  efsa: { label: 'EFSA: Scientific Opinion on Dietary Reference Values for water (2010)', href: 'https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2010.1459' },
  hidrateSpark: { label: 'HidrateSpark – gyártói funkcióleírás', href: 'https://hidratespark.com/pages/make-it-smart' },
  hidrateSparkProduct: { label: 'HidrateSpark PRO 32 oz – gyártói termékoldal', href: 'https://hidratespark.com/products/hidratespark-pro-32oz-smart-water-bottle' },
  waterh: { label: 'WaterH – alkalmazás és követési funkciók', href: 'https://www.waterh.com/pages/about-waterh-app' },
  waterhProduct: { label: 'WaterH Boost 32 oz – gyártói termékoldal', href: 'https://www.waterh.com/products/waterh-boost-smart-water-bottle' },
} as const;

export const FEATURES = [
  { icon: 'bell', title: 'Emlékeztet', text: 'Finom jelzés a napi rutinodhoz.' },
  { icon: 'chart', title: 'Követhető', text: 'Átlátható fogyasztási napló.' },
  { icon: 'sliders', title: 'Alakítható', text: 'Saját célok, saját ritmus.' },
] as const;

export const SITUATIONS = [
  { title: 'Munka', text: 'Megbeszélések és határidők között könnyen kiesik a szünet. Vizsgálandó kérdés: mikor segítene egy halk jelzés?' },
  { title: 'Tanulás', text: 'Hosszú tanulási blokkoknál a figyelem máshol van. Vizsgálandó kérdés: zavar vagy segít egy emlékeztető?' },
  { title: 'Utazás', text: 'Úton megváltozik a napirend. Vizsgálandó kérdés: mennyire praktikus ilyenkor a kulacs és a napló?' },
] as const;

export const PLANNED_FEATURES = [
  { title: 'Ivási emlékeztető', text: 'Tervezett fényjelzés, amely a saját ritmusodhoz igazodna.' },
  { title: 'Fogyasztáskövetés', text: 'Tervezett funkció az elfogyasztott mennyiség rögzítésére.' },
  { title: 'Egyszerű napló', text: 'Napi áttekintés a rögzített bejegyzésekről.' },
  { title: 'Választható cél', text: 'Opcionális, általad megadott cél; a Korty nem ír elő értéket.' },
] as const;

export const WORKFLOW = [
  { title: '1. Rögzítés', text: 'Egy korty vagy egy pohár mennyiségének rögzítése.' },
  { title: '2. Áttekintés', text: 'A napi bejegyzések és az összeg egy helyen.' },
  { title: '3. Emlékeztetés', text: 'Opcionális, finom jelzés a kulacson.' },
] as const;

export const CHOICE_CRITERIA = [
  { title: 'Tisztíthatóság', text: 'Szétszedhető-e, és mi szabad a mosogatóba tenni?' },
  { title: 'Hordozhatóság', text: 'Fér-e a táskába, és mennyire kényelmes a napi használat?' },
  { title: 'Töltés', text: 'Milyen módon és milyen gyakran kell tölteni, ha van elektronika?' },
  { title: 'Alkalmazásigény', text: 'Kell-e hozzá telefon, fiók vagy adatmegosztás?' },
  { title: 'Költség', text: 'A vételár mellett milyen folyamatos költséggel jár?' },
] as const;

export const FAQ = [
  { q: 'Mi az a Korty?', a: 'A Korty egy egyetemi feladathoz készült, fiktív okoskulacs-termékkoncepció. Nem valós, megvásárolható termék, és nincs hozzá fizetési rendszer.' },
  { q: 'Mér valódi kulacsból fogyasztást ez a weboldal?', a: 'Nem. A böngészős bemutató kézi adatbevitelt használ, valódi kulaccsal nem kapcsolódik össze, és Bluetooth-engedélyt sem kér.' },
  { q: 'Hogyan állíthatok be saját célt?', a: 'Az Okoskulacs oldal ivásnaplójában megadhatsz egy opcionális célt milliliterben. Az oldal nem javasol alapértéket. Cél nélkül a napló csak az elfogyasztott mennyiséget mutatja. A sáv a megadott célhoz viszonyított haladást jelzi, nem hidratáltsági állapotot.' },
  { q: 'Mi számít teljes vízbevitelnek?', a: 'A teljes vízbevitelbe az italok, az ételek víztartalma és az anyagcsere során keletkező víz is beletartozik. A sima víz ennek csak egy része, ezért a teljes vízbevitelre vonatkozó referenciaérték nem azonos a megiszandó sima víz mennyiségével. Orvos által előírt folyadékkorlátozást ez az oldal nem írhat felül.' },
  { q: 'Honnan származnak a kutatási adatok?', a: 'A kutatási nézet kiindulópontja a CDC/NHANES 2021–2023-as amerikai étrendi felmérése. Jelenleg nincs beolvasott, ellenőrzött adat az oldalon, ezért üres állapot látható. A források a Források szakaszban vannak.' },
  { q: 'Hová kerülnek a naplóbejegyzéseim?', a: 'A bejegyzések csak a böngésző memóriájában élnek az aktuális munkamenet idejére. Nem kerülnek szerverre vagy külső szolgáltatáshoz, és bármikor törölhetők. Az oldal újratöltésekor elvesznek.' },
] as const;

export const PERSONAS = [
  {
    id: 'iroda',
    label: 'Irodai napok',
    hypothesis: 'Hipotézis: ülőmunka és megbeszélések közben könnyen elmarad az ivás.',
    criteria: ['Halk, nem zavaró emlékeztető', 'Asztalon is jól használható forma', 'Egyszerű napi áttekintés'],
  },
  {
    id: 'egyetemista',
    label: 'Egyetemisták',
    hypothesis: 'Hipotézis: a tanulási időszakban az ár és a hordozhatóság különösen fontos lehet.',
    criteria: ['Elfogadható költség', 'Könnyen hordozható, táskába tehető forma', 'Minimális beállítás'],
  },
  {
    id: 'aktiv',
    label: 'Aktív mindennapok',
    hypothesis: 'Hipotézis: sok mozgás mellett a strapabírás és a gyors rögzítés számít.',
    criteria: ['Tartós, könnyen tisztítható kialakítás', 'Gyors, egykezes rögzítés', 'Rugalmas, saját cél'],
  },
] as const;
export type PersonaId = (typeof PERSONAS)[number]['id'];

export const RESEARCH_QUESTIONS = [
  'Milyen helyzetekben feledkeznek meg az ivásról?',
  'Használnának-e emlékeztetőt?',
  'Mennyire fontos az automatikus követés?',
  'Milyen árkategóriát tartanak elfogadhatónak?',
  'Mi tartaná vissza őket a vásárlástól?',
] as const;

export const CHECKED_ON = '2026-12-07';

export interface Competitor {
  product: string;
  maker: string;
  features: string;
  tracking: string;
  reminder: string;
  app: string;
  price: string;
  source?: { label: string; href: string };
  kind: 'verified' | 'generic';
}

export const COMPETITORS: Competitor[] = [
  {
    product: 'HidrateSpark PRO 32 oz',
    maker: 'HidrateSpark',
    features: 'Gyártói leírás szerint: személyre szabott napi cél, Apple Health, Fitbit, Google Fit és Withings integráció.',
    tracking: 'Gyártói állítás szerint SipSense technológia, amely minden kortyot követ.',
    reminder: 'Ebben a körben nem ellenőriztem.',
    app: 'Igen: Bluetooth-os kísérőalkalmazás (iOS/Android), a gyártó szerint.',
    price: '84,99 USD a gyártói oldalon; az ár ellentmondásos lehet, ezért megjelenítés előtt újra ellenőrizendő.',
    source: SOURCES.hidrateSparkProduct,
    kind: 'verified',
  },
  {
    product: 'WaterH Boost 32 oz',
    maker: 'WaterH',
    features: 'Gyártói leírás szerint: 360°-os LED-fényjelzés, előzmények, megosztás családdal és barátokkal.',
    tracking: 'Alkalmazással a gyártó szerint; a részletes működést nem ellenőriztem.',
    reminder: 'Gyártói leírás szerint LED-fényjelzés.',
    app: 'Igen: kísérőalkalmazás, a gyártó szerint.',
    price: '48,99 USD-tól (akciós; a gyártói oldalon áthúzott ár: 69,99 USD).',
    source: SOURCES.waterhProduct,
    kind: 'verified',
  },
  {
    product: 'Hagyományos kulacs',
    maker: 'Különböző gyártók',
    features: 'Általános kategória: nincs elektronika és nincs napló.',
    tracking: 'Nincs; a követés kézzel vagy fejben történik.',
    reminder: 'Nincs.',
    app: 'Nem szükséges.',
    price: 'Termék- és gyártófüggő; nem vizsgáltam.',
    kind: 'generic',
  },
  {
    product: 'Önálló ivásnapló-alkalmazás',
    maker: 'Különböző fejlesztők',
    features: 'Általános kategória: telefonos naplózás, kulacs nélkül.',
    tracking: 'Kézi rögzítés az alkalmazásban.',
    reminder: 'Alkalmazásfüggő; nem vizsgáltam.',
    app: 'Igen, telefonos alkalmazás.',
    price: 'Alkalmazásfüggő; nem vizsgáltam.',
    kind: 'generic',
  },
];
