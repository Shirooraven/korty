interface Props {
  /** 0–1: a vízszint szemléltető jellegű. */
  level: number;
  glowing?: boolean;
  className?: string;
}

export function Bottle({ level, glowing = false, className = '' }: Props) {
  const clamped = Math.max(0, Math.min(1, level));
  const top = 90 + (1 - clamped) * 250;
  return (
    <figure className={`bottle ${glowing ? 'is-glowing' : ''} ${className}`.trim()}>
      <svg viewBox="0 0 240 420" role="img" aria-labelledby="bottle-title bottle-desc">
        <title id="bottle-title">Korty kulacs illusztráció</title>
        <desc id="bottle-desc">Matt felületű kulacs finom fénygyűrűvel; a benne lévő vízszint a napló összegét szemlélteti.</desc>
        <defs>
          <clipPath id="bottle-clip"><rect x="60" y="80" width="120" height="290" rx="34" /></clipPath>
        </defs>
        <ellipse className="bottle__shadow" cx="120" cy="392" rx="70" ry="10" />
        <rect className="bottle__cap" x="88" y="22" width="64" height="44" rx="14" />
        <rect className="bottle__neck" x="98" y="62" width="44" height="24" rx="6" />
        <rect className="bottle__body" x="60" y="80" width="120" height="290" rx="34" />
        <g clipPath="url(#bottle-clip)">
          <g className="bottle__level" style={{ transform: `translateY(${top}px)` }}>
            <rect className="bottle__water" x="60" y="0" width="120" height="300" />
            <path className="bottle__wave" d="M60 0 q15 -8 30 0 t30 0 t30 0 t30 0 V14 H60z" />
          </g>
        </g>
        <rect className="bottle__shine" x="72" y="100" width="10" height="230" rx="5" />
        <circle className="bottle__ring" cx="120" cy="196" r="38" />
        <path className="bottle__drop" d="M120 178c8 10 14 16 14 24a14 14 0 0 1-28 0c0-8 6-14 14-24z" />
      </svg>
    </figure>
  );
}
