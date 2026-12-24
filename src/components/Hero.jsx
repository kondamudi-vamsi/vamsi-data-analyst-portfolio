import { ArrowDownRight, Download, GraduationCap, Linkedin, MapPin } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData.js';
import AnalyticalGraphic from './AnalyticalGraphic.jsx';

export default function Hero() {
  return (
    <section id="top" className="hero grid-bg-dark" aria-labelledby="hero-title">
      <div className="hero-glow-a" aria-hidden="true" />
      <div className="hero-glow-b" aria-hidden="true" />

      <div className="container hero-grid">
        <div>
          <p className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>{PROFILE.eyebrow}</span>
          </p>

          <h1 id="hero-title" className="hero-name">
            {PROFILE.name}
          </h1>

          <p className="hero-headline">{PROFILE.role}</p>

          <p className="hero-summary">{PROFILE.heroSummary}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              <span>View Projects</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>

            <a
              className="btn btn-secondary-dark"
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
            >
              <Download size={18} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-meta-strip">
            <span className="hero-meta-item">
              <MapPin size={16} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
            <span className="hero-meta-item">
              <GraduationCap size={16} aria-hidden="true" />
              <span>
                {EDUCATION.degree} ({EDUCATION.period})
              </span>
            </span>
            <a
              className="hero-meta-item"
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>LinkedIn Profile</span>
            </a>
          </div>
        </div>

        {/* Right: Dashboard-inspired Profile Snapshot (strictly verified facts + decorative motif) */}
        <aside className="analyst-panel" aria-label="Analyst profile overview">
          <div className="analyst-panel-top">
            <span className="analyst-panel-label">
              <span className="panel-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span>analyst_profile.overview</span>
            </span>
            <span className="analyst-panel-tag">Data Focus</span>
          </div>

          <div className="analyst-facts-grid">
            <div className="analyst-fact-tile">
              <span className="analyst-fact-label">Primary Role</span>
              <span className="analyst-fact-value accent">Data Analyst</span>
            </div>
            <div className="analyst-fact-tile">
              <span className="analyst-fact-label">Education CGPA</span>
              <span className="analyst-fact-value mono-num">
                {EDUCATION.cgpa} / {EDUCATION.cgpaScale}
              </span>
            </div>
            <div className="analyst-fact-tile">
              <span className="analyst-fact-label">Featured Projects</span>
              <span className="analyst-fact-value mono-num">Tableau &amp; Python</span>
            </div>
            <div className="analyst-fact-tile">
              <span className="analyst-fact-label">Academic Span</span>
              <span className="analyst-fact-value mono-num">{EDUCATION.period}</span>
            </div>
          </div>

          <div className="abstract-viz-card">
            <div className="abstract-viz-header">
              <span>Analytical Trend Motif</span>
              <span>Decorative Visual</span>
            </div>
            <AnalyticalGraphic variant="hero" />
          </div>

          <div className="workflow-pills" aria-label="Core analytical workflow">
            {PROFILE.analyticalSteps.map((item) => (
              <div className="workflow-pill" key={item.step}>
                <span>{item.step}</span>
                <strong>{item.label}</strong>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
