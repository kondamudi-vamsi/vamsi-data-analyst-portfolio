import { Compass, LineChart, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

const FOCUS_ICONS = {
  eda: Sparkles,
  viz: LineChart,
  problem: Compass,
};

export default function About() {
  return (
    <section id="about" className="section section-light" tabIndex={-1} aria-labelledby="about-heading">
      <div className="container reveal-scroll">
        <SectionHeading
          id="about-heading"
          eyebrow="About Me"
          title="Turning structured and raw data into clear answers"
          subtitle="Focused exclusively on building a strong foundation as an entry-level Data Analyst."
        />

        <div className="about-grid">
          <div className="about-copy">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="about-focus-list">
            {PROFILE.focusAreas.map((area) => {
              const Icon = FOCUS_ICONS[area.id] || Compass;
              return (
                <article className="focus-card" key={area.id}>
                  <span className="focus-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
