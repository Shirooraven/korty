import { Card } from '../components/Card';
import { ResearchView } from '../components/ResearchView';
import { SourceLink } from '../components/SourceLink';
import { SOURCES } from '../data/content';
import { usePageMeta } from '../lib/usePageMeta';

export function DataPage() {
  usePageMeta('Szokások és adatok – Korty', 'Közérthető tájékoztató a vízivásról, az italbevitelről és a teljes vízbevitelről, forrásalapú kutatási előnézettel.');
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Mit mutatnak a fogyasztási adatok?</h1>
          <p className="lead">Az oldal szokáskövető termékkoncepciót mutat be. Személyre szabott orvosi folyadékigényt nem számol, és nem állítja, hogy mindenkinek ugyanannyit kell innia.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Három különböző fogalom</h2>
          <div className="grid grid--3">
            <Card><h3>Vízivás</h3><p>A sima víz, amelyet önmagában iszol: csapvíz, ásvány- vagy forrásvíz.</p></Card>
            <Card><h3>Italbevitel</h3><p>Minden ital együtt, például tea, kávé, tej és üdítő is.</p></Card>
            <Card><h3>Teljes vízbevitel</h3><p>Az italok, az ételek víztartalma és az anyagcsere során keletkező víz együtt. Az EFSA referenciaértékei erre vonatkoznak, nem a megiszandó sima vízre.</p></Card>
          </div>
          <p className="note">A folyadékigényt többek között az életkor, a nem, a testméret, a testmozgás, a környezeti hőmérséklet és az egészségi állapot befolyásolja. A részleteket az <SourceLink href={SOURCES.efsa.href}>EFSA véleményében</SourceLink> érdemes elolvasni; a számértékeket ott ellenőrizd. Orvos által előírt folyadékkorlátozást ez az oldal nem írhat felül.</p>
        </div>
      </section>

      <section className="section section--water">
        <div className="container">
          <h2>Kutatási előnézet: amerikai felnőttek sima vízfogyasztása</h2>
          <p className="muted">Kiinduló forrás: CDC/NHANES, 2021–2023-as étrendi felmérés, DR1TOT_L fájl, DR1_320Z változó (az előző napi simavíz-fogyasztás grammban). Ez amerikai felmérés, nem magyar adat.</p>
          <ResearchView />
        </div>
      </section>

      <section className="section">
        <div className="container grid grid--2">
          <Card>
            <h2 className="h3">Az adatfelvétel</h2>
            <ul className="plain-list">
              <li><strong>Hely:</strong> Egyesült Államok, polgári, nem intézeti népesség.</li>
              <li><strong>Idő:</strong> 2021. augusztus – 2023. augusztus.</li>
              <li><strong>Mód:</strong> 24 órás visszaemlékezés telefonos interjúval, önbevallás alapján.</li>
              <li><strong>Hiányzó értékek:</strong> a változónál vannak hiányzó értékek; a feldolgozás során dokumentálandók.</li>
              <li><strong>Súlyozás:</strong> a népességre vonatkozó becslésekhez az NHANES súlyozási útmutatója szerint kell eljárni.</li>
            </ul>
          </Card>
          <Card>
            <h2 className="h3">Korlátok</h2>
            <ul className="plain-list">
              <li>Egyetlen nap fogyasztásából nem állapítható meg egyéni, tartós ivási szokás vagy kiszáradás.</li>
              <li>Az adatok nem a Korty hatásosságát mérik.</li>
              <li>A kiegészítőkből és gyógyszerekből származó mennyiség nem része a fájlnak.</li>
              <li>A forrásokat a megjelenítés előtt újra ellenőrizni kell.</li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="section section--mint" id="forrasok" tabIndex={-1}>
        <div className="container">
          <h2>Források</h2>
          <ul className="source-list">
            <li><SourceLink href={SOURCES.nhanesData.href}>{SOURCES.nhanesData.label}</SourceLink></li>
            <li><SourceLink href={SOURCES.nhanesDoc.href}>{SOURCES.nhanesDoc.label}</SourceLink></li>
            <li><SourceLink href={SOURCES.nhanesWeights.href}>{SOURCES.nhanesWeights.label}</SourceLink></li>
            <li><SourceLink href={SOURCES.efsa.href}>{SOURCES.efsa.label}</SourceLink></li>
            <li><SourceLink href={SOURCES.hidrateSpark.href}>{SOURCES.hidrateSpark.label}</SourceLink></li>
            <li><SourceLink href={SOURCES.waterh.href}>{SOURCES.waterh.label}</SourceLink></li>
          </ul>
        </div>
      </section>
    </>
  );
}
