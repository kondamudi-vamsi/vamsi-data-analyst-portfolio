import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>{PROFILE.name}</strong>
          <span>
            {PROFILE.role} · {PROFILE.location} · © {year}
          </span>
        </div>

        <ul className="footer-links">
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
          </li>
          <li>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={PROFILE.resumePath} download={PROFILE.resumeFileName}>
              Resume
            </a>
          </li>
          <li>
            <a className="back-to-top" href="#top">
              <ArrowUp size={14} aria-hidden="true" />
              <span>Top</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
