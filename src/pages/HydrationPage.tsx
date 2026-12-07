import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { HydrationIllustration } from '../components/HydrationIllustration';
import { SourceLink } from '../components/SourceLink';
import { SOURCES } from '../data/content';
import { usePageMeta } from '../lib/usePageMeta';

const REASONS = [
  { title: 'A szervezet alapanyaga', text: 'A víz a szervezet egyik fő összetevője. A sejtekben és a testnedvekben zajló folyamatok vízre épülnek.' },
  { title: 'Hőszabályozás', text: 'Melegben, mozgás közben vagy lázas állapotban a szervezet izzadással hűt, és ezzel vizet veszít. Ezt pótolni kell.' },
  { title: 'Szállítás és kiválasztás', text: 'A víz segít a tápanyagok szállításában és a felesleges anyagok kiválasztásában a vesén keresztül.' },
  { title: 'Közérzet és koncentráció', text: 'Egyes vizsgálatok szerint a kisebb vízhiány is ronthatja a figyelmet és a közérzetet. Az eredmények egyénenként eltérnek.' },
] as const;

const SIGNS = [
  { title: 'Szomjúság', text: 'A szomjúság jelzés, de nem mindig előzi meg időben a vízhiányt, és időseknél vagy mozgás közben gyengébb lehet.' },
  { title: 'A vizelet színe', text: 'A sötétebb vizelet gyakran kevesebb folyadékra utal. Ez csak durva támpont, étel, vitamin és gyógyszer is befolyásolhatja.' },
  { title: 'Fáradtság, fejfájás', text: 'Ezeknek sok oka lehet. Ha tartósan fennállnak, nem a kulacs a megoldás, hanem az orvosi tisztázás.' },
] as const;

export function HydrationPage() {
  usePageMeta('Miért fontos a hidratálás? – Korty', 'Rövid, közérthető áttekintés arról, miért számít a megfelelő folyadékbevitel, és hogyan segíthet a kis, rendszeres ivás.');
  return (
    <>
      <section className="page-head">
        <div className="container grid grid--2">
          <div>
            <h1>Miért fontos a hidratálás?</h1>
            <p className="lead">A víz nélkülözhetetlen az életfolyamatokhoz. A kérdés ritkán az, hogy kell-e inni, inkább az, hogy a nap folyamán eszünkbe jut-e.</p>
          </div>
          <HydrationIllustration />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Mit csinál a víz a szervezetben?</h2>
          <div className="grid grid--2">
            {REASONS.map((r) => (
              <Card key={r.title} as="article">
                <h3 className="h3">{r.title}</h3>
                <p>{r.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--water">
        <div className="container container--narrow">
          <h2>Nem csak a kulacsból jön a víz</h2>
          <p>A teljes vízbevitel az italokból és az ételekből együtt áll össze. A zöldségek, gyümölcsök és levesek is hozzájárulnak. A szükséglet függ a testmérettől, a hőmérséklettől, a mozgástól, az egészségi állapottól és az étrendtől, ezért egyetlen szám nem érvényes mindenkire.</p>
          <p>Ez az oldal ezért nem ad előírt napi mennyiséget. A hivatalos ajánlásokat az EFSA anyagában érdemes elolvasni, a személyes szükségletről pedig orvossal vagy dietetikussal lehet beszélni.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Mire figyelhetsz?</h2>
          <div className="grid grid--3">
            {SIGNS.map((s) => (
              <Card key={s.title} as="article">
                <h3 className="h3">{s.title}</h3>
                <p>{s.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--water">
        <div className="container container--narrow">
          <h2>Miért segíthet a rendszeresség?</h2>
          <p>Sokan nem a tudás hiányával küzdenek, hanem azzal, hogy munka vagy tanulás közben elfelejtenek inni. Egy látható napló és egy halk emlékeztető ebben segíthet. A Korty koncepciója ezt a szokást akarja megkönnyíteni, orvosi célt nem szolgál.</p>
          <Card as="section">
            <h3 className="h3">Fontos</h3>
            <p>Ez az oldal általános tájékoztatás, nem orvosi tanács. Ha vese-, szív- vagy más betegséged van, vagy folyadékbevitel-korlátozást kaptál, az orvosod útmutatását kövesd.</p>
          </Card>
          <p><Button to="/okoskulacs#ivasnaplo">Próbáld ki az ivásnaplót</Button></p>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2>Források</h2>
          <ul>
            <li><SourceLink href={SOURCES.efsa.href}>{SOURCES.efsa.label}</SourceLink></li>
            <li><SourceLink href={SOURCES.nhanesData.href}>{SOURCES.nhanesData.label}</SourceLink></li>
          </ul>
          <p>A forrásokat az oldal elkészítésekor automatikusan nem tudtam teljes egészében megnyitni, ezért közzététel előtt kézzel kell ellenőrizni, hogy az állítások egyeznek-e velük.</p>
        </div>
      </section>
    </>
  );
}
