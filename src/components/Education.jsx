import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

export default function Education() {
  const ratio = EDUCATION.cgpa / EDUCATION.cgpaScale;
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <section id="education" className="section section-subtle" tabIndex={-1} aria-labelledby="education-heading">
      <div className="container reveal-scroll">
        <SectionHeading
          id="education-heading"
          eyebrow="Education"
          title="Academic background"
          subtitle="Undergraduate studies in Data Science supporting analytical thinking and quantitative fundamentals."
        />

        <article className="education-card">
          <div>
            <div className="edu-top">
              <span className="edu-icon" aria-hidden="true">
                <GraduationCap size={24} />
              </span>
              <span className="edu-period mono-num">{EDUCATION.period}</span>
            </div>

            <h3 className="edu-degree">{EDUCATION.degree}</h3>
            <p className="edu-institution">{EDUCATION.institution}</p>
            <span className="edu-location">
              <MapPin size={15} aria-hidden="true" />
              <span>{EDUCATION.location}</span>
            </span>
          </div>

          <div className="cgpa-box" aria-label={`CGPA ${EDUCATION.cgpa} out of ${EDUCATION.cgpaScale}`}>
            <div className="cgpa-ring">
              <svg viewBox="0 0 86 86" width="86" height="86" aria-hidden="true">
                <circle
                  cx="43"
                  cy="43"
                  r={radius}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="8"
                />
                <circle
                  cx="43"
                  cy="43"
                  r={radius}
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  transform="rotate(-90 43 43)"
                />
              </svg>
              <span className="cgpa-ring-value">{EDUCATION.cgpa}</span>
            </div>
            <div className="cgpa-meta">
              <span>Cumulative GPA</span>
              <strong className="mono-num">
                {EDUCATION.cgpa} / {EDUCATION.cgpaScale}
              </strong>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
