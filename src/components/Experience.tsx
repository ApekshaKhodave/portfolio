import { ArrowUpRight, GitBranch, Globe, Sparkles } from 'lucide-react';
import { EXPERIENCE } from '../data/content';
import { AwsGlyph } from './Icons';
import { SectionHeading } from './SectionHeading';
import { cssVars } from '../lib/css';

function OrgMark({ mark }: { mark: (typeof EXPERIENCE)[number]['mark'] }) {
  if (mark === 'google') {
    return (
      <span className="org-mark org-mark--google" aria-hidden="true">
        <span className="org-mark__g">G</span>
        <Sparkles className="org-mark__spark" size={11} strokeWidth={1.8} />
      </span>
    );
  }
  if (mark === 'aws') {
    return (
      <span className="org-mark org-mark--aws" aria-hidden="true">
        <AwsGlyph className="org-mark__aws" />
      </span>
    );
  }
  return (
    <span className="org-mark org-mark--gssoc" aria-hidden="true">
      <span className="org-mark__code">
        <i>&lt;</i>
        <b>/</b>
        <i>&gt;</i>
      </span>
    </span>
  );
}

export function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <SectionHeading
          index="03"
          label="Experience & leadership"
          title={
            <span id="experience-heading">
              Leading from the <em className="serif-accent">front.</em>
            </span>
          }
          aside="Student Ambassador, AWS SBG leader, open-source contributor — different rooms, same instinct: learn in public and bring others along."
        />

        <div className="xp__layout">
          <div className="xp__list">
            {EXPERIENCE.map((item, index) => (
              <article
                key={item.id}
                className={`xp-item xp-item--${item.accent}`}
                data-reveal
                style={cssVars({ '--delay': `${index * 100}ms` })}
              >
                <div className="xp-item__top">
                  <OrgMark mark={item.mark} />
                  <div className="xp-item__heading">
                    <span className="xp-item__period">{item.period}</span>
                    <h3>{item.role}</h3>
                    <p>{item.org}</p>
                  </div>
                </div>
                <p className="xp-item__desc">{item.description}</p>
                <ul className="xp-item__tags" aria-label={`${item.role} focus areas`}>
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <aside className="xp-aside" data-reveal style={cssVars({ '--delay': '160ms' })}>
            <div className="xp-aside__rings" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="xp-aside__label">What I’m open to</span>
            <h3>
              Good problems, <em>great people.</em>
            </h3>
            <p>
              I’m looking for global AI internship opportunities where I can contribute to applied
              AI, generative AI or agentic systems — and keep learning from people who ship.
            </p>

            <ul className="xp-aside__list">
              <li>
                <span className="xp-aside__icon">
                  <Sparkles size={16} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  <strong>AI / ML internships</strong>
                  <small>Applied AI · Generative AI · AI Agents</small>
                </span>
              </li>
              <li>
                <span className="xp-aside__icon">
                  <GitBranch size={16} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  <strong>Open-source collaboration</strong>
                  <small>GSSoC 2026 · AI &amp; agents</small>
                </span>
              </li>
              <li>
                <span className="xp-aside__icon">
                  <Globe size={16} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  <strong>Global teams</strong>
                  <small>Internships &amp; curious conversations</small>
                </span>
              </li>
            </ul>

            <a className="xp-aside__cta" href="#contact">
              Start a conversation
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
