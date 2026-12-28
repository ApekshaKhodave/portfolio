import { useEffect, useState } from 'react';
import { BrainCircuit, GraduationCap, Network, Sparkles } from 'lucide-react';
import { FOCUS_AREAS } from '../data/content';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SectionHeading } from './SectionHeading';
import { cssVars } from '../lib/css';

const FOCUS_ICONS = {
  brain: BrainCircuit,
  sparkles: Sparkles,
  network: Network,
} as const;

const TARGET_CGPA = 7.81;

function CgpaCard() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });
  const reducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setValue(TARGET_CGPA);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const duration = 1500;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(TARGET_CGPA * eased);
      if (progress < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, reducedMotion]);

  return (
    <aside ref={ref} className="cgpa-card" data-reveal style={cssVars({ '--delay': '120ms' })}>
      <div className="cgpa-card__top">
        <span className="micro-label">
          <GraduationCap size={15} strokeWidth={1.7} aria-hidden="true" />
          Academic snapshot
        </span>
        <span className="pill pill--quiet">Third year</span>
      </div>

      <div className="cgpa-card__score" aria-label={`CGPA ${TARGET_CGPA.toFixed(2)} out of 10`}>
        <span className="cgpa-card__number">{value.toFixed(2)}</span>
        <span className="cgpa-card__outof">
          CGPA
          <small>out of 10.0</small>
        </span>
      </div>

      <div className="cgpa-card__meter" aria-hidden="true">
        <span style={{ width: inView ? `${(TARGET_CGPA / 10) * 100}%` : '0%' }} />
      </div>

      <dl className="cgpa-card__details">
        <div>
          <dt>Degree</dt>
          <dd>B.Tech — Artificial Intelligence &amp; Data Science</dd>
        </div>
        <div>
          <dt>College</dt>
          <dd>Government College of Engineering, Kolhapur</dd>
        </div>
        <div>
          <dt>Graduating</dt>
          <dd>2028 · Class of 2028</dd>
        </div>
      </dl>

      <p className="cgpa-card__note">
        <span aria-hidden="true">✳</span>
        Consistent academics, paired with projects that put the theory to work.
      </p>
    </aside>
  );
}

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeading
          index="01"
          label="About me"
          title={
            <span id="about-heading">
              Turning curiosity into <em className="serif-accent">intelligent</em> systems.
            </span>
          }
          aside="I’m equal parts builder and learner — drawn to the moment an idea stops being theory and starts being useful."
        />

        <div className="about__grid">
          <div className="about__story" data-reveal>
            <p className="about__lead">
              I’m Apeksha — a third-year B.Tech Artificial Intelligence &amp; Data Science student
              who believes the most exciting AI is the kind people can actually use.
            </p>
            <p>
              My focus lives where <strong>Applied AI, Generative AI and AI Agents</strong> meet
              product thinking. Give me a messy, real problem — preparing for placements, making
              sense of a market-moving headline, coordinating a complex code change — and I’ll
              enjoy designing the intelligent system that makes it clearer.
            </p>
            <p>
              From leading a local-first multi-agent system to analysing sentiment in real-time
              financial news, I care about the details that turn a demo into something dependable:
              clean reasoning, thoughtful interfaces and a human in control at the right moment.
            </p>

            <div className="about__exploring">
              <span className="about__exploring-label">Currently exploring</span>
              <ul>
                <li>Multi-agent orchestration</li>
                <li>Local-first AI</li>
                <li>Human-in-the-loop workflows</li>
                <li>Applied NLP</li>
              </ul>
            </div>
          </div>

          <CgpaCard />
        </div>

        <div className="focus-grid">
          {FOCUS_AREAS.map((area, index) => {
            const Icon = FOCUS_ICONS[area.icon];
            return (
              <article
                key={area.title}
                className={`focus-card focus-card--${area.accent}`}
                data-reveal
                style={cssVars({ '--delay': `${index * 100}ms` })}
              >
                <div className="focus-card__top">
                  <span className="focus-card__icon">
                    <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="focus-card__index">{area.index}</span>
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <span className="focus-card__meta">{area.meta}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
