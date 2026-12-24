import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Maximize2, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData.js';
import ProjectPreviewSlot from './ProjectPreviewSlot.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      setSelectedProject(null);
    }
  };

  return (
    <section
      id="projects"
      className="section section-dark grid-bg-dark"
      tabIndex={-1}
      aria-labelledby="projects-heading"
    >
      <div className="container reveal-scroll">
        <SectionHeading
          id="projects-heading"
          eyebrow="Featured Projects"
          title="Selected data analytics work"
          subtitle="Hands-on Tableau and Python projects with dedicated space for real dashboard screenshots, live embeds, and GitHub repository links."
        />

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article className="project-card" key={project.id}>
              <ProjectPreviewSlot project={project} />

              <div className="project-body">
                <div className="project-meta-row">
                  <span className="project-category">{project.category}</span>
                  <span className="project-index">Project {project.index}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>

                <ul className="project-bullets">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <ul className="project-tech" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="project-actions">
                  {project.githubUrl ? (
                    <a
                      className="project-link-btn"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>GitHub Repo</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="project-link-btn is-placeholder"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`GitHub link placeholder for ${project.title}. Click to view details.`}
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>GitHub (Add Link)</span>
                    </button>
                  )}

                  {project.liveUrl ? (
                    <a
                      className="project-link-btn"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Live Dashboard</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="project-link-btn is-placeholder"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Dashboard link placeholder for ${project.title}. Click to view details.`}
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Dashboard (Add URL)</span>
                    </button>
                  )}

                  <button
                    type="button"
                    className="project-link-btn primary"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Maximize2 size={14} aria-hidden="true" />
                    <span>Details</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native <dialog> for project detail inspection */}
      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="dialog-project-title"
        onCancel={() => setSelectedProject(null)}
        onClose={() => setSelectedProject(null)}
        onClick={handleBackdropClick}
      >
        {selectedProject && (
          <div className="dialog-inner">
            <div className="dialog-header">
              <div>
                <p className="project-category" style={{ marginBlockEnd: '0.35rem' }}>
                  {selectedProject.category}
                </p>
                <h3 id="dialog-project-title" className="project-title" style={{ marginBlockEnd: 0 }}>
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="dialog-close"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <ProjectPreviewSlot project={selectedProject} />

            <p style={{ color: '#cbd5e1', marginBlock: '1.2rem 1rem', fontSize: '0.96rem' }}>
              {selectedProject.overviewNote}
            </p>

            <ul className="project-bullets">
              {selectedProject.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <ul className="project-tech" style={{ marginBlockEnd: 0 }} aria-label="Technologies">
              {selectedProject.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <div className="dialog-callout">
              <strong>Editable Placeholder Slots:</strong> To add your real dashboard screenshot,
              Tableau Public URL, or GitHub link for this project, update{' '}
              <code>screenshotUrl</code>, <code>liveUrl</code>, and <code>githubUrl</code> inside{' '}
              <code>src/data/portfolioData.js</code>.
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
