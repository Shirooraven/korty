import type { ElementType, ReactNode } from 'react';

interface CardProps {
  as?: ElementType;
  tone?: 'white' | 'water' | 'mint';
  className?: string;
  children: ReactNode;
}

export function Card({ as: Tag = 'div', tone = 'white', className = '', children }: CardProps) {
  return <Tag className={`card card--${tone} ${className}`.trim()}>{children}</Tag>;
}
