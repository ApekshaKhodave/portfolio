import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, FileText, Mail } from 'lucide-react';
import { LINKS, RESUME_PATH } from '../data/content';
import { GithubIcon, LinkedinIcon } from './Icons';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(LINKS.email);
      } else {
        const field = document.createElement('textarea');
        field.value = LINKS.email;
        field.setAttribute('readonly', '');
        field.style.position = 'absolute';
        field.style.left = '-9999px';
        document.body.appendChild(field);
        field.select();
        document.execCommand('copy');
        document.body.removeChild(field);
      }
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact__shell" data-reveal>
          <div className="contact__main">
            <div className="section-heading__meta">
              <span className="section-heading__index">06</span>
              <span className="section-heading__rule" aria-hidden="true" />
              <span className="section-heading__label">Contact</span>
            </div>

            <p className="contact__kicker">Have a role, a project or a problem worth solving?</p>
            <h2 id="contact-heading">
              Let’s build something <em>intelligent.</em>
            </h2>
            <p className="contact__lead">
              I’m open to global AI internships, open-source collaborations and ambitious ideas in
              Applied AI, Generative AI and agentic systems. The fastest way to reach me is email
              — I’d love to hear what you’re building.
            </p>

            <div className="contact__email-row">
              <a className="contact__email" href={`mailto:${LINKS.email}`}>
                <span className="contact__email-icon" aria-hidden="true">
                  <Mail size={19} strokeWidth={1.7} />
                </span>
                <span className="contact__email-copy">
                  <small>Email me at</small>
                  <strong>{LINKS.email}</strong>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
              </a>
              <button
                type="button"
                className={`contact__copy${copied ? ' is-copied' : ''}`}
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                ) : (
                  <Copy size={16} strokeWidth={1.8} aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </div>

          <div className="contact__side">
            <a
              className="contact-link"
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-link__icon contact-link__icon--linkedin">
                <LinkedinIcon size={18} />
              </span>
              <span className="contact-link__copy">
                <small>LinkedIn</small>
                <strong>Connect with me</strong>
              </span>
              <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
            </a>

            <a
              className="contact-link"
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-link__icon contact-link__icon--github">
                <GithubIcon size={18} />
              </span>
              <span className="contact-link__copy">
                <small>GitHub</small>
                <strong>Explore what I’m building</strong>
              </span>
              <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
            </a>

            <a className="contact-link" href={RESUME_PATH} download="Apeksha-Khodave-Resume.pdf">
              <span className="contact-link__icon contact-link__icon--resume">
                <FileText size={18} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="contact-link__copy">
                <small>Résumé</small>
                <strong>Download the one-pager</strong>
              </span>
              <Download size={17} strokeWidth={1.7} aria-hidden="true" />
            </a>

            <div className="contact__availability">
              <span className="pulse-dot" aria-hidden="true" />
              <span>
                <strong>Open to global AI internships</strong>
                <small>Applied AI · Generative AI · AI Agents</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
