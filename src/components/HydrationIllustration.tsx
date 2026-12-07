export function HydrationIllustration({ className = '' }: { className?: string }) {
  return (
    <figure className={`hydration-art ${className}`.trim()}>
      <svg viewBox="0 0 480 360" role="img" aria-labelledby="hyd-title hyd-desc">
        <title id="hyd-title">Illusztráció a hidratálásról</title>
        <desc id="hyd-desc">Egy nagy vízcsepp, benne hullámzó vízzel, körülötte egy pohár, kisebb cseppek és növényi levelek.</desc>
        <defs>
          <clipPath id="hyd-drop-clip">
            <path d="M240 36C196 98 150 148 150 208a90 90 0 0 0 180 0c0-60-46-110-90-172z" />
          </clipPath>
          <linearGradient id="hyd-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#B7E6F3" />
            <stop offset="1" stopColor="#5FB8D6" />
          </linearGradient>
        </defs>
        <ellipse cx="240" cy="336" rx="150" ry="12" fill="#DDF1FF" />
        <circle cx="240" cy="190" r="150" fill="#DDF1FF" />
        <path d="M240 36C196 98 150 148 150 208a90 90 0 0 0 180 0c0-60-46-110-90-172z" fill="#fff" stroke="#8FD3E8" strokeWidth="4" />
        <g clipPath="url(#hyd-drop-clip)">
          <rect x="140" y="200" width="200" height="120" fill="url(#hyd-water)" />
          <path className="hydration-art__wave" d="M120 200q20-12 40 0t40 0t40 0t40 0t40 0t40 0V220H120z" fill="#B7E6F3" />
          <circle cx="215" cy="248" r="6" fill="#fff" opacity="0.7" />
          <circle cx="262" cy="268" r="4" fill="#fff" opacity="0.7" />
          <circle cx="238" cy="224" r="3" fill="#fff" opacity="0.7" />
        </g>
        <path d="M188 120c-12 18-22 34-24 52" fill="none" stroke="#DDF1FF" strokeWidth="8" strokeLinecap="round" />

        <g transform="translate(46 220)">
          <path d="M0 0h62l-8 92a10 10 0 0 1-10 9H18a10 10 0 0 1-10-9z" fill="#fff" stroke="#8FD3E8" strokeWidth="4" strokeLinejoin="round" />
          <path d="M4 34h54l-4 58a8 8 0 0 1-8 7H18a8 8 0 0 1-8-7z" fill="#8FD3E8" />
        </g>

        <g fill="#8FD3E8">
          <path d="M392 90c8 10 12 16 12 22a12 12 0 0 1-24 0c0-6 4-12 12-22z" />
          <path d="M72 104c6 8 9 12 9 17a9 9 0 0 1-18 0c0-5 3-9 9-17z" />
          <path d="M420 200c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15z" />
        </g>

        <g transform="translate(370 230)">
          <path d="M0 100C0 60 20 24 50 6c-2 40-10 70-50 94z" fill="#A8D8B9" />
          <path d="M30 100C34 70 56 50 84 44c-4 28-18 48-54 56z" fill="#7FC29B" />
          <path d="M0 100c18-22 30-44 50-94" fill="none" stroke="#5FA57D" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g fill="#FFB89B">
          <circle cx="100" cy="60" r="5" />
          <circle cx="402" cy="160" r="4" />
          <circle cx="332" cy="48" r="4" />
        </g>
      </svg>
    </figure>
  );
}
