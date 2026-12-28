import type { ReactNode } from 'react';

type Props = {
  index: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  className?: string;
};

export function SectionHeading({ index, label, title, aside, className }: Props) {
  return (
    <header className={`section-heading${className ? ` ${className}` : ''}`} data-reveal>
      <div className="section-heading__meta">
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__rule" aria-hidden="true" />
        <span className="section-heading__label">{label}</span>
      </div>
      <div className="section-heading__row">
        <h2 className="section-heading__title">{title}</h2>
        {aside ? <p className="section-heading__aside">{aside}</p> : null}
      </div>
    </header>
  );
}
