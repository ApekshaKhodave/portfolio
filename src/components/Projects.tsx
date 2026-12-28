import { useCallback, useEffect, useRef, useState, type JSX } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Check,
  Layers,
  Mail,
  Route,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { FLAGSHIP, LINKS, PROJECTS, type Project } from '../data/content';
import { cssVars } from '../lib/css';
import { GithubIcon } from './Icons';
import { NexusWorkbench } from './NexusWorkbench';
import { FinanceVisual, PrepWiseVisual, TruthguardVisual } from './ProjectVisuals';
import { SectionHeading } from './SectionHeading';

const PROJECT_VISUALS: Record<Project['visual'], () => JSX.Element> = {
  prepwise: PrepWiseVisual,
  finance: FinanceVisual,
  truthguard: TruthguardVisual,
};

function NexusModal({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="modal">
      <div className="modal__backdrop" aria-hidden="true" onClick={onClose} />
      <div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="nexus-modal-title"
        ref={dialogRef}
      >
        <div className="modal__top">
          <span className="modal__tag">
            <Sparkles size={13} strokeWidth={1.8} aria-hidden="true" />
            Flagship · System notes
          </span>
          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Close NEXUS AI system notes"
            ref={closeRef}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>

        <div className="modal__body">
          <p className="modal__eyebrow">NEXUS AI</p>
          <h3 id="nexus-modal-title">
            A local-first team of agents, <em className="serif-accent">under one supervisor.</em>
          </h3>
          <p className="modal__lead">
            NEXUS AI is my flagship project: an offline, local-first multi-agent system powered by
            Qwen. It is designed to take a development task from a plain-language request to
            coordinated, multi-file code — without handing control away.
          </p>

          <div className="arch" aria-label="Conceptual NEXUS AI workflow">
            <div className="arch__flow">
              <div className="arch__node">
                <small>01 · Request</small>
                <strong>Your task</strong>
                <span>Natural-language intent</span>
              </div>
              <div className="arch__link" aria-hidden="true">
                <span />
              </div>
              <div className="arch__node arch__node--primary">
                <small>02 · Orchestrate</small>
                <strong>AI supervisor</strong>
                <span>Interprets, plans, delegates</span>
              </div>
              <div className="arch__link" aria-hidden="true">
                <span />
              </div>
              <div className="arch__node">
                <small>03 · Execute</small>
                <strong>Specialist agents</strong>
                <span>Focused roles, intelligently routed</span>
              </div>
            </div>

            <div className="arch__gate">
              <span className="arch__gate-icon">
                <ShieldCheck size={17} aria-hidden="true" />
              </span>
              <span>
                <strong>Human approval gate</strong>
                <small>Code generation is proposed first. Nothing is executed until you approve.</small>
              </span>
            </div>
            <div className="arch__link arch__link--down" aria-hidden="true">
              <span />
            </div>
            <div className="arch__gate arch__gate--mint">
              <span className="arch__gate-icon">
                <Layers size={17} aria-hidden="true" />
              </span>
              <span>
                <strong>Coordinated multi-file edits</strong>
                <small>Approved changes are applied across the affected files together.</small>
              </span>
            </div>
            <p className="arch__caption">Conceptual workflow · illustrative</p>
          </div>

          <div className="modal__grid">
            <div>
              <h4>
                <Sparkles size={15} aria-hidden="true" /> Supervisor-led
              </h4>
              <p>
                One AI supervisor reads the request, sets direction and keeps every specialist
                aligned with the original goal.
              </p>
            </div>
            <div>
              <h4>
                <Route size={15} aria-hidden="true" /> Intelligent routing
              </h4>
              <p>
                Tasks are matched to the right specialist agent, so each part of the work gets the
                focus it needs.
              </p>
            </div>
            <div>
              <h4>
                <ShieldCheck size={15} aria-hidden="true" /> Approval before action
              </h4>
              <p>
                Execution stays approval-based. Proposed changes are staged for a human decision
                before they are applied.
              </p>
            </div>
            <div>
              <h4>
                <Layers size={15} aria-hidden="true" /> Built for real codebases
              </h4>
              <p>
                Code generation and coordinated multi-file edits work together, so a change lands
                consistently across files.
              </p>
            </div>
          </div>
        </div>

        <div className="modal__footer">
          <span>Powered by Qwen · local-first by design</span>
          <a
            className="btn btn--light btn--small"
            href={FLAGSHIP.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon size={15} />
            View on GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <section className="section projects" id="work" aria-labelledby="work-heading">
      <div className="container">
        <SectionHeading
          index="02"
          label="Selected work"
          title={
            <span id="work-heading">
              Systems built for <em className="serif-accent">real</em> impact.
            </span>
          }
          aside="A flagship multi-agent system and three practical AI builds — each one aimed at a problem worth solving."
        />

        <article className="flagship" data-reveal>
          <div className="flagship__copy">
            <div className="flagship__meta">
              <span className="flagship__flag">
                <Sparkles size={13} strokeWidth={1.8} aria-hidden="true" />
                Flagship project
              </span>
              <span className="flagship__index">01 / 04</span>
            </div>

            <h3 className="flagship__title">
              NEXUS <em>AI</em>
            </h3>
            <p className="flagship__tagline">
              Offline. Local-first. <em>Multi-agent.</em>
            </p>
            <p className="flagship__desc">{FLAGSHIP.description}</p>

            <ul className="flagship__features" aria-label="NEXUS AI core capabilities">
              {FLAGSHIP.features.map((feature) => (
                <li key={feature.title}>
                  <span className="feature-check" aria-hidden="true">
                    <Check size={12} strokeWidth={2.6} />
                  </span>
                  <span>
                    <strong>{feature.title}</strong>
                    <small>{feature.detail}</small>
                  </span>
                </li>
              ))}
            </ul>

            <div className="flagship__stack" aria-label="NEXUS AI stack and focus">
              {FLAGSHIP.stack.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="flagship__actions">
              <a
                className="btn btn--light"
                href={FLAGSHIP.repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={16} />
                View on GitHub
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <button type="button" className="btn btn--glass" onClick={openModal}>
                <Layers size={16} strokeWidth={1.8} aria-hidden="true" />
                Explore the system
              </button>
            </div>
          </div>

          <div className="flagship__visual">
            <NexusWorkbench />
            <p className="flagship__caption">
              Interactive preview — step through <span>Route</span>, <span>Plan</span>,{' '}
              <span>Approve</span> and <span>Edit</span>.
            </p>
          </div>
        </article>

        <div className="project-grid">
          {PROJECTS.map((project, index) => {
            const Visual = PROJECT_VISUALS[project.visual];
            return (
              <article
                key={project.id}
                className={`project-card project-card--${project.accent}`}
                data-reveal
                style={cssVars({ '--delay': `${index * 110}ms` })}
              >
                <div className="project-card__visual">
                  <Visual />
                </div>

                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span className="index-label">{project.index} / 04</span>
                    <span className="project-card__tagline">{project.tagline}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-card__stack">
                    <span className="stack-label">Stack &amp; focus</span>
                    <ul>
                      {project.stack.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-card__actions">
                    {project.live && (
                      <a
                        className="btn btn--light btn--small"
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {project.repo && (
                      <a
                        className="btn btn--glass btn--small"
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GithubIcon size={15} />
                        GitHub
                      </a>
                    )}
                    {project.secondary && (
                      <a className="btn btn--light btn--small" href={project.secondary.href}>
                        <Mail size={14} aria-hidden="true" />
                        {project.secondary.label}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="projects__footnote" data-reveal>
          Curious what else I’m experimenting with?{' '}
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
            Browse more on GitHub
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </p>
      </div>

      {modalOpen && createPortal(<NexusModal onClose={closeModal} />, document.body)}
    </section>
  );
}
