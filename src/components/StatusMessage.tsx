import type { ReactNode } from 'react';

interface Props {
  kind: 'info' | 'error' | 'loading' | 'empty' | 'success';
  title?: string;
  children: ReactNode;
  id?: string;
}

export function StatusMessage({ kind, title, children, id }: Props) {
  const role = kind === 'error' ? 'alert' : 'status';
  return (
    <div id={id} className={`status status--${kind}`} role={role}>
      {title && <strong className="status__title">{title}</strong>}
      <div>{children}</div>
    </div>
  );
}
