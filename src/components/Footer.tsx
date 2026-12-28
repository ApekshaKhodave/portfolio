import { ArrowUp, Mail } from 'lucide-react';
import { LINKS, NAV_ITEMS, RESUME_PATH } from '../data/content';
import { GithubIcon, LinkedinIcon, LogoMark } from './Icons';

const FOOTER_LINKS = [...NAV_ITEMS, { id: 'contact', label: 'Contact' }];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <a className="brand" href="#top" aria-label="Apeksha Khodave — back to top">
            <LogoMark size={34} className="brand__mark" />
            <span className="brand__name">
              Apeksha <em>Khodave</em>
            </span>
          </a>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            <ul>
              {FOOTER_LINKS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href={RESUME_PATH} download="Apeksha-Khodave-Resume.pdf">
                  Résumé
                </a>
              </li>
            </ul>
          </nav>

          <div className="site-footer__socials">
            <a href={`mailto:${LINKS.email}`} aria-label="Email Apeksha Khodave">
              <Mail size={17} strokeWidth={1.7} aria-hidden="true" />
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Apeksha Khodave on GitHub"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Apeksha Khodave on LinkedIn"
            >
              <LinkedinIcon size={17} />
            </a>
          </div>
        </div>

        <div className="site-footer__wordmark" aria-hidden="true">
          Apeksha <em>Khodave</em>
        </div>

        <div className="site-footer__bottom">
          <p>© 2026 Apeksha Khodave. Built with React, curiosity and careful attention to detail.</p>
          <a className="site-footer__toplink" href="#top">
            Back to top
            <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
