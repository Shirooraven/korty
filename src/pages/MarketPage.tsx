import { useSearchParams } from 'react-router-dom';
import { Card } from '../components/Card';
import { SourceLink } from '../components/SourceLink';
import { StatusMessage } from '../components/StatusMessage';
import { CHECKED_ON, COMPETITORS, PERSONAS, RESEARCH_QUESTIONS, type PersonaId } from '../data/content';
import { usePageMeta } from '../lib/usePageMeta';

export function MarketPage() {
  usePageMeta('Piackutatás – Korty', 'Okoskulacsok és alternatívák összehasonlítása gyártói források alapján, célcsoportonként bemutatott szempontokkal.');
  const [params, setParams] = useSearchParams();
  const requested = params.get('csoport');
  const persona = PERSONAS.find((p) => p.id === requested) ?? PERSONAS[0];

  const select = (id: PersonaId) => setParams({ csoport: id }, { replace: true });

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Milyen kulacs illik a mindennapokhoz?</h1>
          <p className="lead">A célcsoportok problémái hipotézisek. Az összehasonlítás gyártói forrásokra épül, amelyeket {CHECKED_ON} napján ellenőriztünk.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Célcsoportok</h2>
          <div className="segmented" role="group" aria-label="Célcsoport kiválasztása">
            {PERSONAS.map((p) => (
              <button key={p.id} type="button" aria-pressed={p.id === persona.id} onClick={() => select(p.id)}>{p.label}</button>
            ))}
          </div>
          <Card tone="water" className="persona">
            <h3>{persona.label}</h3>
            <p><em>{persona.hypothesis}</em></p>
            <h4>Fontos szempontok</h4>
            <ul className="plain-list">
              {persona.criteria.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </Card>
        </div>
      </section>

      <section className="section section--water">
        <div className="container">
          <h2>Összehasonlítás</h2>
          <p className="muted">A gyártói állítások nem független vizsgálati eredmények. Az árak változhatnak.</p>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Termékösszehasonlító táblázat">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">Termék</th><th scope="col">Gyártó</th><th scope="col">Funkciók</th><th scope="col">Követés módja</th>
                  <th scope="col">Emlékeztető</th><th scope="col">Alkalmazásigény</th><th scope="col">Ár és pénznem</th>
                  <th scope="col">Ellenőrzés dátuma</th><th scope="col">Forrás</th>
                </tr>
              </thead>
              <tbody>
                {COMPETITORS.map((c) => (
                  <tr key={c.product}>
                    <th scope="row">{c.product}</th>
                    <td>{c.maker}</td><td>{c.features}</td><td>{c.tracking}</td><td>{c.reminder}</td><td>{c.app}</td><td>{c.price}</td>
                    <td>{c.kind === 'verified' ? CHECKED_ON : 'Nem vizsgált'}</td>
                    <td>{c.source ? <SourceLink href={c.source.href}>{c.source.label}</SourceLink> : 'Általános kategória, nincs konkrét forrás'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid--2">
          <Card tone="mint">
            <h2 className="h3">Következtetések (hipotézisek)</h2>
            <ul className="plain-list">
              <li>A Korty koncepciója az egyszerű emlékeztetésre és az áttekinthető naplóra épít.</li>
              <li>Az alkalmazásigényt és az árat a célcsoport szempontjából még vizsgálni kell.</li>
              <li>Az összehasonlítás nem állítja, hogy a Korty jobb a meglévő termékeknél.</li>
            </ul>
          </Card>
          <Card>
            <h2 className="h3">Kérdőív: kutatási kérdések</h2>
            <StatusMessage kind="info">Nem végeztünk tényleges adatfelvételt, ezért nincsenek válaszok, vásárlói vélemények vagy eredményszázalékok.</StatusMessage>
            <ol className="plain-list">
              {RESEARCH_QUESTIONS.map((q) => <li key={q}>{q}</li>)}
            </ol>
          </Card>
        </div>
      </section>
    </>
  );
}
