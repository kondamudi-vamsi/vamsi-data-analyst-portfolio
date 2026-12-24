import { INTERNSHIPS } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section section-light" tabIndex={-1} aria-labelledby="experience-heading">
      <div className="container reveal-scroll">
        <SectionHeading
          id="experience-heading"
          eyebrow="Internships"
          title="Training & internship experience"
          subtitle="Programs focused on practical Tableau analytics and Python-based data analysis."
        />

        <ol className="timeline" style={{ listStyle: 'none' }}>
          {INTERNSHIPS.map((item) => (
            <li
              key={item.id}
              className={`timeline-item${item.secondary ? ' is-secondary' : ''}`}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-header">
                <h3 className="timeline-role">{item.role}</h3>
                <span className="timeline-badge">{item.badge}</span>
              </div>
              <p className="timeline-org">{item.organization}</p>
              <p className="timeline-desc">{item.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
