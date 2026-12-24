import { BarChart3, SlidersHorizontal, Table2, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

const CATEGORY_ICONS = {
  terminal: Terminal,
  sliders: SlidersHorizontal,
  barChart: BarChart3,
  table: Table2,
};

export default function Skills() {
  return (
    <section id="skills" className="section section-subtle" tabIndex={-1} aria-labelledby="skills-heading">
      <div className="container reveal-scroll">
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical Skills"
          title="Core data analytics toolkit"
          subtitle="Practical tools, libraries, and analytical methods organized across the reporting and exploration workflow."
        />

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon] || BarChart3;
            return (
              <article className="skill-card" key={category.id}>
                <div className="skill-card-head">
                  <span className="skill-icon-box" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="skill-count">
                    {category.skills.length} {category.skills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                <h3>{category.title}</h3>
                <p className="skill-card-desc">{category.description}</p>

                <ul className="skill-tags">
                  {category.skills.map((skill) => (
                    <li className="skill-tag" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
