import { Bottle } from '../components/Bottle';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Icon } from '../components/Icon';
import { IntakeDemo } from '../components/IntakeDemo';
import { FEATURES, SITUATIONS } from '../data/content';
import { usePageMeta } from '../lib/usePageMeta';
import { useIntake } from '../state/IntakeContext';

export function HomePage() {
  usePageMeta('Korty – Minden korty számít.', 'Korty: okoskulacs-termékkoncepció, amely emlékeztet az ivásra, és segít áttekinteni a napi fogyasztásodat.');
  const { total, goal } = useIntake();
  const level = goal ? Math.min(total / goal, 1) : Math.min(total / 1000, 1);

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__text">
            <p className="eyebrow">Fiktív termékkoncepció</p>
            <h1>Minden korty számít.</h1>
            <p className="lead">Egy kulacsötlet, amely emlékeztet az ivásra, és segít áttekinteni a napi fogyasztásodat.</p>
            <div className="btn-row">
              <Button to="/okoskulacs">Ismerd meg a Kortyot</Button>
              <Button to="/okoskulacs#ivasnaplo" variant="secondary">Próbáld ki az ivásnaplót</Button>
            </div>
          </div>
          <div className="hero__visual">
            <Bottle level={level} className="hero__bottle" />
            <IntakeDemo variant="compact" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Tervezett funkciók</h2>
          <p className="muted">A kártyák a koncepció tervezett funkcióit mutatják, nem kész termék tulajdonságait.</p>
          <div className="grid grid--3">
            {FEATURES.map((f) => (
              <Card key={f.title}>
                <span className="icon-badge"><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--water">
        <div className="container">
          <h2>Mikor marad el egy korty?</h2>
          <p className="muted">Három élethelyzet, amelyet a koncepció vizsgálni szeretne. Ezek kérdések, nem megállapított tények.</p>
          <div className="grid grid--3">
            {SITUATIONS.map((s) => (
              <Card key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid--2 align-center">
          <div>
            <h2>Mit mutatnak a valódi adatok?</h2>
            <p>A kutatási előnézet az amerikai CDC/NHANES 2021–2023-as étrendi felmérésére épül. Ez nem magyar felmérés, és nem a Korty hatásosságát méri. Egyetlen napi önbevallás alapján nem lehet egyéni szokásra következtetni.</p>
            <div className="btn-row">
              <Button to="/adatok">Fogyasztási adatok</Button>
              <Button to="/piackutatas" variant="secondary">Piackutatás</Button>
            </div>
          </div>
          <Card tone="mint">
            <h3>Forrásalapú tájékoztatás</h3>
            <p>A naplóadat, a kutatási eredmény és a termékkoncepció állításai külön szakaszokban szerepelnek, hogy elkülöníthetők maradjanak.</p>
          </Card>
        </div>
      </section>
    </>
  );
}
