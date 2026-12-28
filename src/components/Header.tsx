import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, Mail, Menu, X } from 'lucide-react';
import { LINKS, NAV_ITEMS, RESUME_PATH } from '../data/content';
import { GithubIcon, LinkedinIcon, LogoMark } from './Icons';
import { cssVars } from '../lib/css';

const SECTION_IDS = ['about', 'work', 'experience', 'skills', 'education', 'contact'];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 18);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;

      let current: string | null = null;
      const marker = window.innerHeight * 0.34;
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= marker) current = id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = 'contact';
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`}
      >
        <div className="scroll-progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
        <div className="container site-header__inner">
          <a className="brand" href="#top" aria-label="Apeksha Khodave — back to top" onClick={closeMenu}>
            <LogoMark size={36} className="brand__mark" />
            <span className="brand__name">
              Apeksha <em>Khodave</em>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={active === item.id ? 'is-active' : undefined}
                    aria-current={active === item.id ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a
              className="btn btn--light btn--small site-header__resume"
              href={RESUME_PATH}
              download="Apeksha-Khodave-Resume.pdf"
            >
              <Download size={15} strokeWidth={2} aria-hidden="true" />
              <span>Résumé</span>
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav aria-label="Mobile navigation">
            <ul className="mobile-menu__list">
              {NAV_ITEMS.map((item, index) => (
                <li key={item.id} style={cssVars({ '--i': index })}>
                  <a href={`#${item.id}`} onClick={closeMenu}>
                    <span className="mobile-menu__index">0{index + 1}</span>
                    <span className="mobile-menu__label">{item.label}</span>
                    <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li style={cssVars({ '--i': NAV_ITEMS.length })}>
                <a href="#contact" onClick={closeMenu}>
                  <span className="mobile-menu__index">06</span>
                  <span className="mobile-menu__label">Contact</span>
                  <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
          <div className="mobile-menu__footer">
            <a className="btn btn--light" href={RESUME_PATH} download="Apeksha-Khodave-Resume.pdf" onClick={closeMenu}>
              <Download size={16} aria-hidden="true" />
              Download Résumé
            </a>
            <div className="mobile-menu__socials">
              <a href={`mailto:${LINKS.email}`} aria-label="Email Apeksha">
                <Mail size={18} aria-hidden="true" />
              </a>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="Apeksha on GitHub">
                <GithubIcon size={18} />
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Apeksha on LinkedIn">
                <LinkedinIcon size={18} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
