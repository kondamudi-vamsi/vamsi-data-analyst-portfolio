import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData.js';
import SectionHeading from './SectionHeading.jsx';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section section-light"
      tabIndex={-1}
      aria-labelledby="certifications-heading"
    >
      <div className="container reveal-scroll">
        <SectionHeading
          id="certifications-heading"
          eyebrow="Certifications"
          title="Verified learning credentials"
          subtitle="Completed certifications in Tableau analytics, Python data analysis, and foundational data concepts."
        />

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert) => (
            <article className="cert-card" key={cert.id}>
              <div className="cert-top">
                <span className="cert-icon" aria-hidden="true">
                  <Award size={20} />
                </span>
                <span className="cert-tag">{cert.tag}</span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
