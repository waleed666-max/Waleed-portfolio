import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";
import ProjectCard from "./ProjectCard";

export default function Projects({ onProjectsLoaded, onBuyProject }) {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    try {
      const q = query(collection(db, "projects"), orderBy("order", "asc"));
      const unsub = onSnapshot(
        q,
        (snapshot) => {
          const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
          setProjects(list);
          setStatus("ready");
          onProjectsLoaded?.(list);
        },
        (err) => {
          console.error(err);
          setStatus("error");
        }
      );
      return () => unsub();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }, [onProjectsLoaded]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="section-head">
          <span className="section-num">02</span>
          <h2>Projects</h2>
        </div>

        {status === "loading" && (
          <div className="projects-grid">
            {[1, 2, 3].map((n) => (
              <div className="project-skeleton" key={n}>
                <div className="skeleton-thumb" />
                <div className="skeleton-body">
                  <div className="skeleton-line w-60" />
                  <div className="skeleton-line w-90" />
                  <div className="skeleton-line w-75" />
                </div>
              </div>
            ))}
          </div>
        )}
        {status === "error" && (
          <p className="state-msg">Couldn't load projects right now.</p>
        )}
        {status === "ready" && projects.length === 0 && (
          <p className="state-msg">No projects added yet — check back soon.</p>
        )}

        {status === "ready" && projects.length > 0 && (
          <div className="projects-grid">
            {projects.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                onOpenCaseStudy={setSelected}
                onBuyProject={onBuyProject}
              />
            ))}
          </div>
        )}
      </div>

      {selected && (
        <div
          className="case-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <aside className="case-drawer" role="dialog" aria-label={`${selected.title} case study`}>
            <div className="case-drawer-head">
              <div>
                <span className="case-drawer-eyebrow">CASE STUDY &amp; ARCHITECTURE</span>
                <h3>{selected.title}</h3>
              </div>
              <button
                type="button"
                className="case-drawer-close"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
              >
                ✕
              </button>
            </div>

            {selected.image && (
              <img
                src={selected.image}
                alt={`${selected.title} preview`}
                className="case-drawer-img"
              />
            )}

            <p className="case-drawer-desc">{selected.description}</p>

            <div className="case-drawer-meta-grid">
              <div className="case-drawer-box">
                <span className="case-drawer-label">Architecture</span>
                <p>{selected.architecture || "Full-Stack Web Architecture"}</p>
              </div>
              <div className="case-drawer-box">
                <span className="case-drawer-label">Key Impact</span>
                <p className="case-impact-text">
                  {selected.impact || "Production-ready, responsive & maintainable"}
                </p>
              </div>
            </div>

            {selected.problem && (
              <div className="case-drawer-box">
                <span className="case-drawer-label">Problem &amp; Engineering Solution</span>
                <p>{selected.problem}</p>
              </div>
            )}

            <div className="tech-stack-block">
              <span className="tech-stack-label">Tech Stack</span>
              <div className="tech-tags">
                {(selected.tech || []).map((t) => (
                  <span className="tech-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="case-drawer-actions">
              {selected.buyLabel && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const proj = selected;
                    setSelected(null);
                    onBuyProject?.(proj);
                  }}
                >
                  {selected.buyLabel} →
                </button>
              )}
              {selected.link && (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Live Demo →
                </a>
              )}
              {selected.github && (
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  GitHub Repo →
                </a>
              )}
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
