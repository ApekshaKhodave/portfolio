import { Award, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { CERTIFICATIONS, type Certification } from '../data/content';
import { cssVars } from '../lib/css';
import { TechIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

function CertIcon({ icon }: { icon: Certification['icon'] }) {
  if (icon === 'award') {
    return <Award size={22} strokeWidth={1.7} aria-hidden="true" />;
  }
  return <TechIcon name={icon} size={24} />;
}

export function Education() {
  return (
    <section className="section education" id="education" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeading
          index="05"
          label="Education & certifications"
          title={
            <span id="education-heading">
              A foundation built for <em className="serif-accent">what’s next.</em>
            </span>
          }
          aside="Strong academics, cloud credentials and a habit of learning in public — the formal side of the same curiosity."
        />

        <div className="edu-grid">
          <article className="edu-card" data-reveal>
            <div className="edu-card__top">
              <span className="edu-card__label">
                <GraduationCap size={15} strokeWidth={1.7} aria-hidden="true" />
                Education
              </span>
              <span className="edu-card__pill">Expected 2028</span>
            </div>

            <div className="edu-card__body">
              <div className="edu-card__main">
                <p className="edu-card__kicker">Bachelor of Technology</p>
                <h3 className="edu-card__degree">
                  Artificial Intelligence &amp; <em>Data Science</em>
                </h3>

                <p className="edu-card__school">
                  <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                  Government College of Engineering, Kolhapur
                </p>

                <div className="edu-card__focus">
                  <span className="stack-label">Focus areas</span>
                  <ul>
                    <li>Applied AI</li>
                    <li>Generative AI</li>
                    <li>AI Agents</li>
                    <li>Data Science</li>
                  </ul>
                </div>
              </div>

              <div className="edu-card__stats">
                <div className="edu-stat edu-stat--main">
                  <small>CGPA</small>
                  <strong>
                    7.81<span>/ 10</span>
                  </strong>
                  <em>Academic performance</em>
                </div>
                <div className="edu-stat">
                  <small>Currently</small>
                  <strong>Third year</strong>
                  <em>B.Tech · AI &amp; DS</em>
                </div>
                <div className="edu-stat">
                  <small>Graduating</small>
                  <strong>2028</strong>
                  <em>Expected graduation</em>
                </div>
              </div>
            </div>
          </article>

          <div className="certs" data-reveal style={cssVars({ '--delay': '120ms' })}>
            <div className="certs__head">
              <span className="certs__label">
                <Award size={15} strokeWidth={1.7} aria-hidden="true" />
                Certifications &amp; badges
              </span>
              <span className="certs__count">
                {String(CERTIFICATIONS.length).padStart(2, '0')} credentials
              </span>
            </div>

            <div className="certs__grid">
              {CERTIFICATIONS.map((cert, index) => (
                <article
                  key={cert.id}
                  className={`cert-card cert-card--${cert.accent}`}
                  style={cssVars({ '--i': index })}
                >
                  <span className="cert-card__icon" aria-hidden="true">
                    <CertIcon icon={cert.icon} />
                  </span>
                  <div className="cert-card__copy">
                    <div className="cert-card__meta">
                      <span className="cert-card__issuer">{cert.issuer}</span>
                      <span className="cert-card__date">{cert.date}</span>
                    </div>
                    <h3>{cert.title}</h3>
                    {cert.skills && cert.skills.length > 0 ? (
                      <p className="cert-card__skills">{cert.skills.join(' · ')}</p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>

            <div className="certs__note">
              <Sparkles size={15} strokeWidth={1.7} aria-hidden="true" />
              <p>
                Credentials from <strong>Amazon Web Services</strong>, <strong>Google</strong>,{' '}
                <strong>Udacity</strong> and the <strong>GirlScript Foundation</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
