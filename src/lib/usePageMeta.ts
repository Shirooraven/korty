import { useEffect } from 'react';

const DEFAULT_DESC = 'Korty: egyetemi okoskulacs-termékkoncepció a tudatos folyadékfogyasztásért.';

export function usePageMeta(title: string, description: string = DEFAULT_DESC) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
}
