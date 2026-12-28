const WORDS = [
  'Applied AI',
  'Generative AI',
  'AI Agents',
  'Multi-Agent Systems',
  'NLP',
  'Cloud',
  'Open Source',
  'Human-in-the-loop',
];

function FocusTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="focusbar__track" aria-hidden={duplicate || undefined}>
      {WORDS.map((word) => (
        <li key={word}>
          <span>{word}</span>
          <i aria-hidden="true">✳</i>
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <div className="focusbar" role="region" aria-label="Areas of focus">
      <div className="container focusbar__inner">
        <span className="focusbar__label">Focus</span>
        <div className="focusbar__viewport">
          <div className="focusbar__rail">
            <FocusTrack />
            <FocusTrack duplicate />
          </div>
        </div>
      </div>
    </div>
  );
}
