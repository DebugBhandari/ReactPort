import React, { useContext } from "react";
import PP from "../assets/logoimg.png";
import { JsonContext } from "../App";
import "./index.css";

const projectInitials = (title) =>
  title
    .split(/\s|\.|-/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

export const Landing = () => {
  const data = useContext(JsonContext);

  return (
    <section className="landing" id="landing">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Full-stack software engineer · Helsinki, Finland</p>
          <h1>Building dependable products for people and businesses.</h1>
          <p className="hero-summary">
            I design and deliver thoughtful web experiences across the stack—from
            polished React interfaces to resilient backend services and cloud infrastructure.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#projects">View selected work</a>
            <a className="secondary-action" href={`mailto:${data.email}`}>Get in touch</a>
          </div>
          <ul className="hero-details" aria-label="Professional details">
            <li><strong>Based in</strong>{data.city}, {data.country}</li>
            <li><strong>Originally from</strong>{data.from}</li>
            <li><strong>Email</strong><a href={`mailto:${data.email}`}>{data.email}</a></li>
          </ul>
        </div>
        <aside className="hero-profile" tabIndex="0">
          <div className="profile-image-wrap" title="Hover to bring the portrait forward">
            <img src={PP} alt={`Portrait of ${data.name}`} className="pp" />
            <span className="profile-light-sweep" aria-hidden="true" />
            <span className="profile-pose-label" aria-hidden="true">Hello</span>
          </div>
          <p className="profile-label">{data.name}</p>
          <p className="profile-role">Associate Software Engineer</p>
          <div className="profile-availability"><span /> Open to meaningful collaboration</div>
        </aside>
      </div>

      <section className="projects-section" id="projects" aria-labelledby="projects-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="projects-heading">Projects that turn ideas into useful tools.</h2>
          </div>
          <p>Explore a selection of product, platform, and learning projects.</p>
        </div>
        <div className="project-grid">
          {data.projects.map((project) => {
            const technologies = project.tools.split(",").map((tool) => tool.trim());
            const codeUrl = project.url || project.gitRepo;

            return (
              <article className="project-card" key={project.title}>
                <div className="project-mark" aria-hidden="true">{projectInitials(project.title)}</div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="technology-list">
                    {technologies.slice(0, 4).map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
                {(project.demo || codeUrl) && (
                  <div className="project-links">
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer" className="project-link">
                        Live Project <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {codeUrl && (
                      <a href={codeUrl} target="_blank" rel="noreferrer" className="project-link">
                        View Code <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </section>
  );
};