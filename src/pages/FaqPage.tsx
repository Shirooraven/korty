import { Accordion } from '../components/Accordion';
import { Card } from '../components/Card';
import { FAQ } from '../data/content';
import { usePageMeta } from '../lib/usePageMeta';

export function FaqPage() {
  usePageMeta('GYIK – Korty', 'Gyakori kérdések a Korty koncepcióról, az ivásnaplóról, a teljes vízbevitelről és az adatkezelésről.');
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Kérdések és válaszok</h1>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <Accordion items={FAQ} />
        </div>
      </section>

      <section className="section section--water">
        <div className="container grid grid--2">
          <Card as="section">
            <h2 className="h3" id="ai-hasznalat" tabIndex={-1}>AI-használat</h2>
            <p>Az oldal szövegének és kódjának elkészítésében mesterséges intelligencia is segített. A tartalmat, különösen a forrásokat, árakat és egészségügyi állításokat a közzététel előtt emberi ellenőrzésnek kell megerősítenie.</p>
          </Card>
          <Card as="section">
            <h2 className="h3" id="adatkezeles" tabIndex={-1}>Adatkezelés</h2>
            <p>A saját kód nem gyűjt azonosító adatot, és nem továbbítja a naplót külső szolgáltatásnak. Az ivásnapló csak a böngésző memóriájában él, és nem kerül tartós mentésre. A tényleges tárhelyszolgáltató a kiszolgálás során technikai adatokat (például IP-címet) kezelhet; ennek szerepét a választott tárhely feltételei szerint kell jelezni. Az oldal a Google Fonts betűtípust tölti be külső szolgáltatótól.</p>
          </Card>
        </div>
      </section>
    </>
  );
}
