import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'ghost';

interface CommonProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

type ButtonProps = CommonProps & ({ to: string } & { onClick?: never } | ({ to?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>));

export function Button(props: ButtonProps) {
  const { variant = 'primary', children, className = '' } = props;
  const cls = `btn btn--${variant} ${className}`.trim();
  if ('to' in props && props.to !== undefined) {
    return <Link to={props.to} className={cls}>{children}</Link>;
  }
  const { variant: _v, children: _c, className: _cn, to: _t, ...rest } = props as CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined };
  return <button type="button" className={cls} {...rest}>{children}</button>;
}
