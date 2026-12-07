import { Component, useEffect, useState, type ReactNode } from 'react';
import type { ResearchDataset } from '../data/nhanes';
import { SOURCES } from '../data/content';
import { SourceLink } from './SourceLink';
import { StatusMessage } from './StatusMessage';

type Loaded =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: ResearchDataset | null };

/** A kutatási adat külön forrásból és külön állapotban él, mint az ivásnapló. */
function useResearchData(): Loaded {
  const [state, setState] = useState<Loaded>({ status: 'loading' });
  useEffect(() => {
    let alive = true;
    import('../data/nhanes')
      .then((m) => alive && setState({ status: 'ready', data: m.researchDataset }))
      .catch(() => alive && setState({ status: 'error' }));
    return () => { alive = false; };
  }, []);
  return state;
}

const fmt = (n: number) => n.toLocaleString('hu-HU', { maximumFractionDigits: 1 });

function DataTable({ data }: { data: ResearchDataset }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Kutatási adatok táblázata">
      <table>
        <caption>{data.title}</caption>
        <thead>
          <tr><th scope="col">Csoport</th><th scope="col">Érték ({data.unit})</th><th scope="col">Résztvevők (n)</th></tr>
        </thead>
        <tbody>
          {data.groups.map((g) => (
            <tr key={g.label}><th scope="row">{g.label}</th><td>{fmt(g.value)}</td><td>{g.n}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BarChart({ data }: { data: ResearchDataset }) {
  const max = Math.max(...data.groups.map((g) => g.value));
  if (!Number.isFinite(max) || max <= 0) throw new Error('Érvénytelen adat');
  return (
    <figure className="chart">
      <figcaption>{data.title}</figcaption>
      <ul className="chart__bars">
        {data.groups.map((g) => (
          <li key={g.label}>
            <span className="chart__label">{g.label}</span>
            <span className="chart__track"><span className="chart__bar" style={{ width: `${(g.value / max) * 100}%` }} /></span>
            <span className="chart__value">{fmt(g.value)} {data.unit}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

class ChartBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function ResearchView() {
  const loaded = useResearchData();
  const [view, setView] = useState<'chart' | 'table'>('chart');

  if (loaded.status === 'loading') return <StatusMessage kind="loading">Kutatási adatok betöltése…</StatusMessage>;
  if (loaded.status === 'error') {
    return (
      <StatusMessage kind="error" title="Az adatok most nem tölthetők be.">
        A termékoldalak ettől függetlenül használhatók. Az eredeti adatok itt érhetők el: <SourceLink href={SOURCES.nhanesData.href}>{SOURCES.nhanesData.label}</SourceLink>.
      </StatusMessage>
    );
  }
  const data = loaded.data;
  return (
    <div className="research">
      <div className="segmented" role="group" aria-label="Megjelenítés">
        <button type="button" aria-pressed={view === 'chart'} onClick={() => setView('chart')}>Grafikon</button>
        <button type="button" aria-pressed={view === 'table'} onClick={() => setView('table')}>Táblázat</button>
      </div>
      {!data ? (
        <StatusMessage kind="empty" title="Még nincs ellenőrzött adat ebben a nézetben.">
          Az NHANES-fájlokat (DR1TOT_L, DR1_320Z változó) ebben a verzióban nem olvastuk be és nem dolgoztuk fel, ezért nem mutatunk számokat. Az eredeti adatok: <SourceLink href={SOURCES.nhanesData.href}>{SOURCES.nhanesData.label}</SourceLink>, dokumentáció: <SourceLink href={SOURCES.nhanesDoc.href}>{SOURCES.nhanesDoc.label}</SourceLink>.
        </StatusMessage>
      ) : (
        <>
          {view === 'chart' ? (
            <ChartBoundary fallback={<><StatusMessage kind="error">A grafikon nem jeleníthető meg, ezért táblázatot mutatunk.</StatusMessage><DataTable data={data} /></>}>
              <BarChart data={data} />
            </ChartBoundary>
          ) : (
            <DataTable data={data} />
          )}
          <dl className="meta-list">
            <dt>Minta</dt><dd>{data.sample}</dd>
            <dt>Szűrés</dt><dd>{data.filtering}</dd>
            <dt>Hiányzó értékek</dt><dd>{data.missing}</dd>
            <dt>Súlyozás</dt><dd>{data.weighted ? 'NHANES-súlyozással' : 'Súlyozatlan: csak a vizsgált mintát írja le, nem az amerikai népességet.'}</dd>
          </dl>
        </>
      )}
    </div>
  );
}
