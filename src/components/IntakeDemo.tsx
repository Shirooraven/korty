import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { useIntake } from '../state/IntakeContext';
import { formatMl, parseAmount } from '../lib/intake';
import { Button } from './Button';
import { Card } from './Card';
import { Icon } from './Icon';
import { ProgressIndicator } from './ProgressIndicator';
import { StatusMessage } from './StatusMessage';
import { Bottle } from './Bottle';

interface Props {
  variant?: 'compact' | 'full';
}

export function IntakeDemo({ variant = 'full' }: Props) {
  const { entries, total, goal, goalText, goalResult, add, remove, reset, setGoalText } = useIntake();
  const [amountText, setAmountText] = useState('');
  const [amountError, setAmountError] = useState<string | null>(null);
  const [glowing, setGlowing] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const uid = useId();
  const full = variant === 'full';

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const level = goal ? Math.min(total / goal, 1) : Math.min(total / 1000, 1);

  function submitCustom(e: FormEvent) {
    e.preventDefault();
    const result = parseAmount(amountText);
    if (!result.ok) {
      setAmountError(result.error);
      return;
    }
    setAmountError(null);
    add(result.value);
    setAmountText('');
  }

  function previewReminder() {
    setGlowing(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setGlowing(false), 2200);
  }

  const goalError = goalResult && !goalResult.ok ? goalResult.error : null;

  return (
    <div className={`intake intake--${variant}`}>
      <Card as="section" tone="white" className="intake__card">
        <h3 id={`${uid}-h`}>Ivásnapló demó</h3>
        <p className="muted">Kézi adatbevitel. A bejegyzések csak ebben a böngészőmunkamenetben élnek, és nem kerülnek szerverre.</p>

        <div className="intake__total" aria-live="polite">
          <span className="intake__total-label">Elfogyasztott mennyiség</span>
          <span className="intake__total-value">{formatMl(total)}</span>
        </div>

        <ProgressIndicator total={total} goal={goal} />

        <div className="intake__quick" role="group" aria-label="Gyors rögzítés">
          <Button variant="primary" onClick={() => add(150)}>+150 ml</Button>
          <Button variant="primary" onClick={() => add(250)}>+250 ml</Button>
        </div>

        <form className="intake__form" onSubmit={submitCustom} noValidate>
          <label htmlFor={`${uid}-amount`}>Egyéni mennyiség (ml)</label>
          <div className="intake__row">
            <input
              id={`${uid}-amount`}
              inputMode="decimal"
              autoComplete="off"
              value={amountText}
              onChange={(e) => { setAmountText(e.target.value); if (amountError) setAmountError(null); }}
              aria-invalid={amountError ? true : undefined}
              aria-describedby={amountError ? `${uid}-amount-err` : undefined}
              placeholder="pl. 200"
            />
            <Button variant="secondary" type="submit">Hozzáadás</Button>
          </div>
          {amountError && <p className="field-error" id={`${uid}-amount-err`} role="alert">{amountError}</p>}
        </form>

        {full && (
          <div className="intake__form">
            <label htmlFor={`${uid}-goal`}>Saját cél (ml, nem kötelező)</label>
            <input
              id={`${uid}-goal`}
              inputMode="decimal"
              autoComplete="off"
              value={goalText}
              onChange={(e) => setGoalText(e.target.value)}
              aria-invalid={goalError ? true : undefined}
              aria-describedby={`${uid}-goal-help${goalError ? ` ${uid}-goal-err` : ''}`}
              placeholder="üresen hagyható"
            />
            <p className="muted small" id={`${uid}-goal-help`}>
              Az oldal nem javasol célt. Ha nem adsz meg, a napló csak az összeget mutatja. Orvosi folyadékkorlátozást ez a demó nem írhat felül.
            </p>
            {goalError && <p className="field-error" id={`${uid}-goal-err`} role="alert">{goalError}</p>}
          </div>
        )}

        <h4>Bejegyzések</h4>
        {entries.length === 0 ? (
          <StatusMessage kind="empty">Még nincs bejegyzés. Használd a gombokat a rögzítéshez.</StatusMessage>
        ) : (
          <ul className="entries">
            {entries.map((e) => (
              <li key={e.id}>
                <span><strong>{formatMl(e.ml)}</strong> <span className="muted">· {e.time}</span></span>
                <button type="button" className="icon-btn" onClick={() => remove(e.id)} aria-label={`Bejegyzés törlése: ${formatMl(e.ml)}, ${e.time}`}>
                  <Icon name="trash" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="intake__actions">
          <Button variant="ghost" onClick={reset} disabled={entries.length === 0}>Napló törlése</Button>
          {full && <Button variant="secondary" onClick={previewReminder}>Emlékeztető előnézete</Button>}
        </div>
      </Card>

      {full && (
        <div className="intake__visual">
          <Bottle level={level} glowing={glowing} />
          <p className="muted small center">
            Szemléltető illusztráció: a vízszint a napló összegét mutatja.
            {glowing && ' Emlékeztető előnézet: a kulacs fénygyűrűje felvillan.'}
          </p>
          <span className="visually-hidden" role="status">{glowing ? 'Az emlékeztető előnézete megjelent.' : ''}</span>
        </div>
      )}
    </div>
  );
}
