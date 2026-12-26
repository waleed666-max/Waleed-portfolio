export default function ProjectCard({ project, onOpenCaseStudy, onBuyProject }) {
  const { title, description, tech = [], link, github, image, buyLabel } = project;

  return (
    <article
      className="project-card project-card-interactive"
      onClick={() => onOpenCaseStudy?.(project)}
    >
      {image ? (
        <img className="project-thumb" src={image} alt={`${title} screenshot`} />
      ) : (
        <div className="project-thumb-fallback">{(title || "?").charAt(0)}</div>
      )}
      <div className="project-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tech-stack-block">
          <span className="tech-stack-label">Tech Stack</span>
          <div className="tech-tags">
            {tech.map((t) => (
              <span className="tech-tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="project-links" onClick={(e) => e.stopPropagation()}>
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="live-demo-link">
              <span className="live-dot" />
              Live Demo →
            </a>
          )}
          {buyLabel && (
            <button
              type="button"
              className="buy-store-link"
              onClick={() => onBuyProject?.(project)}
            >
              <span className="buy-dot" />
              {buyLabel} →
            </button>
          )}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub →
            </a>
          )}
          <button
            type="button"
            className="case-study-btn"
            onClick={() => onOpenCaseStudy?.(project)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <span>Case Study</span>
          </button>
        </div>
      </div>
    </article>
  );
}
