import { Check, ShieldCheck, Sparkles } from 'lucide-react';

export function PrepWiseVisual() {
  return (
    <div
      className="mock mock--prepwise"
      role="img"
      aria-label="Illustrative preview of the PrepWise AI dashboard: an ATS resume score, readiness tracks for resume, aptitude and interviews, a mock interview card and coding practice."
    >
      <div className="mock__window pw" aria-hidden="true">
        <div className="mock__bar">
          <div className="win-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mock__url">prepwise-ai / dashboard</span>
          <span className="pw__bar-chip">AI powered</span>
        </div>

        <div className="pw__body">
          <aside className="pw__rail">
            <span className="pw__logo">P</span>
            <span className="pw__rail-dot is-active" />
            <span className="pw__rail-dot" />
            <span className="pw__rail-dot" />
            <span className="pw__rail-dot" />
          </aside>

          <div className="pw__main">
            <div className="pw__head">
              <div>
                <small>Placement readiness</small>
                <strong>Dashboard</strong>
              </div>
              <span className="pw__streak">
                <Sparkles size={11} />
                Personalised
              </span>
            </div>

            <div className="pw__score">
              <div className="pw__ring">
                <svg viewBox="0 0 120 120">
                  <defs>
                    <linearGradient id="pw-ring-grad" x1="10" y1="10" x2="110" y2="110" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#c77795" />
                      <stop offset="1" stopColor="#832b50" />
                    </linearGradient>
                  </defs>
                  <circle cx="60" cy="60" r="48" className="pw__ring-track" />
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    className="pw__ring-fill"
                    stroke="url(#pw-ring-grad)"
                    strokeDasharray="301.6"
                    strokeDashoffset="42.2"
                    transform="rotate(-90 60 60)"
                  />
                </svg>
                <div className="pw__ring-center">
                  <strong>86</strong>
                  <small>ATS score</small>
                </div>
              </div>

              <div className="pw__score-copy">
                <small>Resume analysis</small>
                <strong>Strong match</strong>
                <p>Keyword gaps flagged with fixes that actually read like you.</p>
                <span className="pw__mini-chip">
                  <Check size={10} strokeWidth={2.4} /> Report ready
                </span>
              </div>
            </div>

            <div className="pw__tracks">
              <div className="pw__track">
                <span>Resume</span>
                <i>
                  <b style={{ width: '82%' }} />
                </i>
              </div>
              <div className="pw__track">
                <span>Aptitude</span>
                <i>
                  <b style={{ width: '64%' }} />
                </i>
              </div>
              <div className="pw__track">
                <span>Interviews</span>
                <i>
                  <b style={{ width: '48%' }} />
                </i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <span className="mock-caption" aria-hidden="true">Illustrative UI</span>
    </div>
  );
}

export function FinanceVisual() {
  return (
    <div
      className="mock mock--finance"
      role="img"
      aria-label="Illustrative preview of the AI Financial News Impact Predictor: a Market Pulse dashboard with a rising sentiment chart, a sample analysed news story tagged bullish for banking, and a sector impact summary."
    >
      <div className="mock__window fin" aria-hidden="true">
        <div className="mock__bar">
          <div className="win-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mock__url">market-pulse / streamlit</span>
          <span className="fin__live">
            <i />
            Live feed
          </span>
        </div>

        <div className="fin__body">
          <div className="fin__head">
            <div>
              <small>AI Financial Intelligence</small>
              <strong>Market Pulse</strong>
            </div>
            <span className="fin__chip">Gemini + NLP</span>
          </div>

          <div className="fin__chart">
            <svg viewBox="0 0 340 104" preserveAspectRatio="none">
              <defs>
                <linearGradient id="fin-area" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#2f6a56" stopOpacity="0.24" />
                  <stop offset="1" stopColor="#2f6a56" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="fin-line" x1="0" y1="0" x2="340" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6aa58e" />
                  <stop offset="1" stopColor="#2f6a56" />
                </linearGradient>
              </defs>
              {[24, 52, 80].map((y) => (
                <line key={y} x1="0" x2="340" y1={y} y2={y} stroke="rgba(37,26,38,0.08)" strokeDasharray="3 6" />
              ))}
              <path
                d="M0 84 C 22 82, 34 70, 54 72 C 76 74, 86 58, 108 61 C 132 64, 144 48, 166 51 C 190 54, 202 38, 224 41 C 248 44, 262 28, 284 31 C 302 33, 320 18, 340 11 L 340 104 L 0 104 Z"
                fill="url(#fin-area)"
              />
              <path
                d="M0 84 C 22 82, 34 70, 54 72 C 76 74, 86 58, 108 61 C 132 64, 144 48, 166 51 C 190 54, 202 38, 224 41 C 248 44, 262 28, 284 31 C 302 33, 320 18, 340 11"
                fill="none"
                stroke="url(#fin-line)"
                strokeWidth="2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <circle cx="340" cy="11" r="4" fill="#2f6a56" />
              <circle cx="340" cy="11" r="8" fill="#2f6a56" fillOpacity="0.16" />
            </svg>
            <div className="fin__chart-legend">
              <span>
                <i /> Sentiment trend
              </span>
              <span>Sample data</span>
            </div>
          </div>

          <div className="fin__row">
            <div className="fin__card">
              <div className="fin__card-top">
                <span className="fin__source">Sample story</span>
                <span className="fin__badge">Bullish</span>
              </div>
              <strong>Rate decision lifts banking outlook</strong>
              <div className="fin__meta">
                <span>Banking</span>
                <span>Positive sentiment</span>
              </div>
            </div>
            <div className="fin__side">
              <div>
                <small>Sentiment</small>
                <strong className="is-mint">Positive</strong>
              </div>
              <div>
                <small>Impact</small>
                <strong>High</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <span className="mock-caption" aria-hidden="true">Illustrative UI</span>
    </div>
  );
}

export function TruthguardVisual() {
  return (
    <div
      className="mock mock--truthguard"
      role="img"
      aria-label="Illustrative preview of Truthguard AI: a claim analysis screen with highlighted article text, source credibility meter, language-pattern checks and a reminder to check before sharing."
    >
      <div className="mock__window tg" aria-hidden="true">
        <div className="mock__bar">
          <div className="win-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mock__url">truthguard / analysis</span>
          <span className="tg__chip">
            <ShieldCheck size={11} />
            NLP engine
          </span>
        </div>

        <div className="tg__body">
          <div className="tg__head">
            <div>
              <small>Claim analysis</small>
              <strong>Read between the headlines.</strong>
            </div>
          </div>

          <div className="tg__claim">
            <span className="tg__claim-label">Sample claim</span>
            <div className="tg__lines">
              <span className="tg__line" style={{ width: '93%' }} />
              <span className="tg__phrase">
                officials <mark>confirm</mark> the change
              </span>
              <span className="tg__line" style={{ width: '76%' }} />
              <span className="tg__line" style={{ width: '52%' }} />
            </div>
          </div>

          <div className="tg__meter">
            <div className="tg__meter-head">
              <span>Source credibility</span>
              <strong>Analysing signals</strong>
            </div>
            <div className="tg__bar">
              <span className="tg__bar-zone" />
              <span className="tg__bar-marker" />
            </div>
            <div className="tg__scale">
              <span>Needs scrutiny</span>
              <span>More credible</span>
            </div>
          </div>

          <div className="tg__checks">
            <span>
              <Check size={11} strokeWidth={2.4} /> Language pattern
            </span>
            <span>
              <Check size={11} strokeWidth={2.4} /> Source signals
            </span>
            <span>
              <Sparkles size={11} /> AI-assisted review
            </span>
          </div>
        </div>
      </div>

      <span className="mock-caption" aria-hidden="true">Illustrative UI</span>
    </div>
  );
}
