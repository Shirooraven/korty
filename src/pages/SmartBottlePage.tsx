import { Card } from '../components/Card';
import { IntakeDemo } from '../components/IntakeDemo';
import { CHOICE_CRITERIA, PLANNED_FEATURES, WORKFLOW } from '../data/content';
import { usePageMeta } from '../lib/usePageMeta';

export function SmartBottlePage() {
  usePageMeta('Okoskulacs – Korty', 'A Korty okoskulacs termékkoncepciója: tervezett emlékeztető, fogyasztáskövetés és napló, kipróbálható ivásnapló-demóval.');
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Egy kulacs a napi rutinodhoz.</h1>
          <p className="lead">A Korty egy fiktív okoskulacs-koncepció: finom emlékeztető, átlátható napló és saját cél, kényszer nélkül. Az alábbi funkciók tervezettek, a termék nem létezik.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Tervezett funkciók</h2>
          <div className="grid grid--4">
            {PLANNED_FEATURES.map((f) => (
              <Card key={f.title}><h3>{f.title}</h3><p>{f.text}</p></Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--water">
        <div className="container">
          <h2>Működési elképzelés</h2>
          <div className="grid grid--3">
            {WORKFLOW.map((w) => (
              <Card key={w.title}><h3>{w.title}</h3><p>{w.text}</p></Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="ivasnaplo" tabIndex={-1}>
        <div className="container">
          <h2>Próbáld ki az ivásnaplót</h2>
          <p className="muted">Böngészős bemutató: valódi kulacshoz nem kapcsolódik, és nem kér Bluetooth-, mikrofon- vagy értesítési engedélyt.</p>
          <IntakeDemo variant="full" />
        </div>
      </section>

      <section className="section section--mint">
        <div className="container">
          <h2>Gyakorlati választási szempontok</h2>
          <p className="muted">Konkrét műszaki értéket csak ellenőrzött termékadatként vagy tervezett specifikációként közlünk; a Korty esetében ilyen még nincs rögzítve.</p>
          <div className="grid grid--3">
            {CHOICE_CRITERIA.map((c) => (
              <Card key={c.title}><h3>{c.title}</h3><p>{c.text}</p></Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
