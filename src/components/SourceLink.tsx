export function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  if (!/^https:\/\//.test(href)) return <span>{children}</span>;
  return (
    <a className="source-link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> (külső oldal, új lapon nyílik)</span>
    </a>
  );
}
