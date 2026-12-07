import { progress } from '../lib/intake';
import { formatMl } from '../lib/intake';

interface Props {
  total: number;
  goal: number | null;
}

export function ProgressIndicator({ total, goal }: Props) {
  const p = progress(total, goal);
  if (!p) {
    return <p className="progress-note">Cél nélkül csak az elfogyasztott mennyiséget mutatjuk: <strong>{formatMl(total)}</strong>.</p>;
  }
  return (
    <div className="progress">
      <div
        className="progress__track"
        role="progressbar"
        aria-label="Haladás a megadott célhoz"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.min(p.percent, 100)}
        aria-valuetext={`${p.percent}% a megadott célhoz képest`}
      >
        <div className="progress__fill" style={{ width: `${p.barFraction * 100}%` }} />
      </div>
      <p className="progress-note">
        Haladás a megadott célhoz: <strong>{p.percent}%</strong> ({formatMl(total)} / {formatMl(goal as number)}).
        {p.percent >= 100 && ' A sáv telített; a valós összeg fent látható. Ez csak a saját célodhoz viszonyított haladás.'}
      </p>
    </div>
  );
}
