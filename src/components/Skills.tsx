import { useMemo, useState } from 'react';
import { Layers, MousePointer2, Sparkles } from 'lucide-react';
import {
  SKILLS,
  SKILL_CATEGORIES,
  type Skill,
  type SkillCategory,
} from '../data/content';
import { cssVars } from '../lib/css';
import { TechIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

type Filter = 'all' | SkillCategory;

const SKILL_COLORS: Record<string, string> = {
  python: '#3d6d9e',
  cpp: '#4b5a9a',
  java: '#a86a2c',
  javascript: '#9a7a1e',
  sql: '#3d7d94',
  ml: '#7a4a94',
  genai: '#9d4a82',
  agents: '#2f7a86',
  gemini: '#6d5a9e',
  aws: '#b0702a',
  fastapi: '#2c7f70',
  mongodb: '#3d7f55',
  streamlit: '#b04a4a',
  pandas: '#5a4f9e',
  numpy: '#3f62a0',
  plotly: '#6a55a0',
  git: '#b0523d',
};

const CATEGORY_SHORT: Record<SkillCategory, string> = {
  languages: 'Language',
  ai: 'AI & GenAI',
  cloud: 'Cloud & Backend',
  data: 'Data & Tools',
};

const CATEGORY_ORDER = SKILL_CATEGORIES.map((category) => category.id);

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  return (
    <article
      className={`skill-card skill-card--${skill.category}`}
      style={cssVars({
        '--i': index,
        '--icon-color': SKILL_COLORS[skill.icon] ?? '#7a4a94',
      })}
    >
      <div className="skill-card__top">
        <span className="skill-card__icon">
          <TechIcon name={skill.icon} size={22} />
        </span>
        <span className="skill-card__cat">{CATEGORY_SHORT[skill.category]}</span>
      </div>
      <h3>{skill.name}</h3>
      <p>{skill.blurb}</p>
    </article>
  );
}

export function Skills() {
  const [filter, setFilter] = useState<Filter>('all');

  const tabs = useMemo(
    () => [
      { id: 'all' as Filter, label: 'All', short: 'All', count: SKILLS.length },
      ...SKILL_CATEGORIES.map((category) => ({
        id: category.id as Filter,
        label: category.label,
        short: category.short,
        count: SKILLS.filter((skill) => skill.category === category.id).length,
      })),
    ],
    [],
  );

  const visibleSkills = useMemo(() => {
    if (filter === 'all') {
      return [...SKILLS].sort(
        (a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category),
      );
    }
    return SKILLS.filter((skill) => skill.category === filter);
  }, [filter]);

  const activeLabel = tabs.find((tab) => tab.id === filter)?.label ?? 'All';

  return (
    <section className="section skills" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeading
          index="04"
          label="Technical toolkit"
          title={
            <span id="skills-heading">
              A stack tuned for <em className="serif-accent">building.</em>
            </span>
          }
          aside="From data and models to APIs and interfaces — the tools I reach for to take an idea from notebook to product."
        />

        <div className="skills__panel" data-reveal>
          <div className="skills__top">
            <div className="skill-tabs" role="group" aria-label="Filter skills by category">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`skill-tab${filter === tab.id ? ' is-active' : ''}`}
                  aria-pressed={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                >
                  <span className="skill-tab__label">{tab.label}</span>
                  <span className="skill-tab__label-short">{tab.short}</span>
                  <span className="skill-tab__count">{tab.count}</span>
                </button>
              ))}
            </div>
            <span className="skills__hint" aria-hidden="true">
              <MousePointer2 size={13} />
              Tap to explore
            </span>
          </div>

          <div className="skills__meta">
            <p>
              <Sparkles size={13} aria-hidden="true" />
              <span>
                <strong>{visibleSkills.length}</strong>{' '}
                {visibleSkills.length === 1 ? 'capability' : 'capabilities'} in{' '}
                <strong>{activeLabel}</strong>
              </span>
            </p>
            <span className="skills__meta-note">
              <Layers size={13} aria-hidden="true" />
              Languages · Models · Agents · Cloud · Data
            </span>
          </div>

          <div
            className={`skills__grid${filter === 'all' ? ' skills__grid--all' : ''}`}
            key={filter}
            aria-live="polite"
          >
            {visibleSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
