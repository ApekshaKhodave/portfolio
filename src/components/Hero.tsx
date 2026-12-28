import { ArrowDownRight, Download } from 'lucide-react';
import { LINKS, RESUME_PATH } from '../data/content';
import { cssVars } from '../lib/css';
import { GithubIcon } from './Icons';

const ROLES = [
  { when: "'26", title: 'Google Student Ambassador', detail: 'Student Ambassador Program' },
  { when: 'Now', title: 'AWS SBG Leader', detail: 'Student Builder Group · SBGL' },
  { when: "'26", title: 'GSSoC Contributor', detail: 'AI / Agents & Open Source' },
];

function ProfileCard() {
  return (
    <div className="profile-card">
      <div className="profile-card__top">
        <span className="profile-card__label">In short</span>
        <span className="profile-card__mark" aria-hidden="true">
          ✳
        </span>
      </div>

      <p className="profile-card__name">Apeksha Khodave</p>
      <p className="profile-card__role">AI &amp; Data Science student · GCE Kolhapur</p>

      <p className="profile-card__statement">
        I build calm, capable AI systems — and keep a <em>human in control</em> of the moments that
        matter.
      </p>

      <ul className="profile-card__roles" aria-label="Roles and leadership">
        {ROLES.map((role) => (
          <li key={role.title}>
            <span className="profile-card__when">{role.when}</span>
            <span className="profile-card__what">
              <strong>{role.title}</strong>
              <small>{role.detail}</small>
            </span>
          </li>
        ))}
      </ul>

      <div className="profile-card__foot">
        <span className="pulse-dot pulse-dot--small" aria-hidden="true" />
        Currently building <strong>NEXUS AI</strong>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow intro-fade" style={cssVars({ '--d': '60ms' })}>
            <span className="pulse-dot" aria-hidden="true" />
            Aspiring AI Engineer
            <span className="hero__eyebrow-sep" aria-hidden="true" />
            <span className="hero__eyebrow-soft">Open to global internships</span>
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__line">
              <span style={cssVars({ '--d': '120ms' })}>Building</span>
            </span>
            <span className="hero__line">
              <em className="hero__line-accent" style={cssVars({ '--d': '200ms' })}>
                Intelligent
              </em>
            </span>
            <span className="hero__line">
              <span style={cssVars({ '--d': '280ms' })}>Solutions for</span>
            </span>
            <span className="hero__line">
              <span style={cssVars({ '--d': '360ms' })}>Real-World</span>
            </span>
            <span className="hero__line">
              <span style={cssVars({ '--d': '440ms' })}>
                Problems<span className="hero__dot">.</span>
              </span>
            </span>
          </h1>

          <p className="hero__lede intro-fade" style={cssVars({ '--d': '620ms' })}>
            I’m <strong>Apeksha Khodave</strong>, a third-year AI &amp; Data Science student at
            Government College of Engineering, Kolhapur. I turn models into useful products — from
            local-first multi-agent systems to tools that make real decisions easier.
          </p>

          <div className="hero__actions intro-fade" style={cssVars({ '--d': '740ms' })}>
            <a
              className="btn btn--light btn--lg"
              href={RESUME_PATH}
              download="Apeksha-Khodave-Resume.pdf"
            >
              <Download size={17} strokeWidth={2} aria-hidden="true" />
              Download Résumé
            </a>
            <a
              className="btn btn--glass btn--lg"
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={17} />
              GitHub
            </a>
            <a className="hero__connect" href="#contact">
              <span>Let’s Connect</span>
              <span className="hero__connect-icon" aria-hidden="true">
                <ArrowDownRight size={17} strokeWidth={1.8} />
              </span>
            </a>
          </div>

          <dl className="hero__facts intro-fade" style={cssVars({ '--d': '860ms' })}>
            <div>
              <dt>CGPA</dt>
              <dd>
                7.81 <span>/ 10</span>
              </dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>
                Applied AI <span>&amp; agents</span>
              </dd>
            </div>
            <div>
              <dt>Graduating</dt>
              <dd>2028</dd>
            </div>
          </dl>
        </div>

        <div className="hero__visual intro-rise" style={cssVars({ '--d': '380ms' })}>
          <div className="hero__visual-frame" aria-hidden="true" />
          <ProfileCard />
          <p className="hero__visual-note">
            <span aria-hidden="true">✳</span>
            Third-year B.Tech · Government College of Engineering, Kolhapur
          </p>
        </div>
      </div>
    </section>
  );
}
