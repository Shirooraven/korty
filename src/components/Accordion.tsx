import { useId, useState } from 'react';
import { Icon } from './Icon';

interface Item {
  q: string;
  a: string;
}

export function Accordion({ items }: { items: readonly Item[] }) {
  const base = useId();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className="accordion__item" key={item.q}>
            <h3>
              <button
                type="button"
                className="accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={`${base}-p${i}`}
                id={`${base}-t${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className={`accordion__icon ${isOpen ? 'is-open' : ''}`}><Icon name="chevron" /></span>
              </button>
            </h3>
            <div id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-t${i}`} hidden={!isOpen} className="accordion__panel">
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
