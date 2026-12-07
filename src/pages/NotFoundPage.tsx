import { Button } from '../components/Button';
import { usePageMeta } from '../lib/usePageMeta';

export function NotFoundPage() {
  usePageMeta('Az oldal nem található – Korty', 'A keresett oldal nem található.');
  return (
    <section className="page-head">
      <div className="container">
        <h1>Az oldal nem található.</h1>
        <p className="lead">Lehet, hogy elírtad a címet, vagy az oldal már nem érhető el.</p>
        <Button to="/">Vissza a főoldalra</Button>
      </div>
    </section>
  );
}
