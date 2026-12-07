import { Link } from 'react-router-dom';
import { NAV } from '../data/content';
import { Icon } from './Icon';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__brand">Korty</p>
          <p>Minden korty számít.</p>
        </div>
        <nav aria-label="Gyorslinkek">
          <h2 className="footer__h">Oldalak</h2>
          <ul>
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Tájékoztató linkek">
          <h2 className="footer__h">Tudnivalók</h2>
          <ul>
            <li><Link to="/adatok#forrasok">Források</Link></li>
            <li><Link to="/gyik#adatkezeles">Adatkezelés</Link></li>
            <li><Link to="/gyik#ai-hasznalat">AI-használat</Link></li>
          </ul>
        </nav>
        <div className="footer__top">
          <button type="button" className="btn btn--secondary" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
            <Icon name="up" size={20} /> Vissza a tetejére
          </button>
        </div>
      </div>
      <div className="container footer__legal">
        <p>Korty · Egyetemi termékkoncepció a tudatos folyadékfogyasztásért.</p>
      </div>
    </footer>
  );
}
