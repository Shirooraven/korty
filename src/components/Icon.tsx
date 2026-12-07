import type { ReactNode } from 'react';

const paths: Record<string, ReactNode> = {
  drop: <path d="M12 3c4 5 7 8.5 7 12a7 7 0 0 1-14 0c0-3.500 3-7 7-12z" />,
  bell: <><path d="M6 17h12l-1.500-2V10a4.500 4.500 0 0 0-9 0v5L6 17z" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
  chart: <><path d="M4 20V4" /><path d="M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></>,
  sliders: <><path d="M5 7h14M5 17h14" /><circle cx="9" cy="7" r="2" /><circle cx="15" cy="17" r="2" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  up: <path d="M12 19V6M6 12l6-6 6 6" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  trash: <><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" /></>,
};

export function Icon({ name, size = 24 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}
