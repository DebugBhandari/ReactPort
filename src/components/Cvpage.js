import React, { useContext } from "react";
import { JsonContext } from "../App";
import "./index.css";

const skillLabels = ["Frontend", "Backend & cloud", "Data", "Tools & platforms"];

export const Cvpage = () => {
  const data = useContext(JsonContext);

  return (
    <section className="cvPage" id="cvPage">
      <div className="section-heading experience-heading">
        <div>
          <p className="eyebrow">Background</p>
          <h2>Experience grounded in product delivery.</h2>
        </div>
        <a className="secondary-action" href="https://drive.google.com/file/d/1j_Q1ZideI58NwoyF_0wBmX0vTkVJ-hJn/view?usp=sharing" target="_blank" rel="noreferrer">
          Download résumé <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="resume-layout">
        <section className="experience-section" aria-labelledby="experience-heading">
          <h3 id="experience-heading">Experience</h3>
          <div className="timeline">
            {data.experience.map((role) => (
              <article className="timeline-item" key={`${role.organization}-${role.duration}`}>
                <p className="timeline-date">{role.duration}</p>
                <div>
                  <h4>{role.position}</h4>
                  <p className="timeline-company">{role.organization}</p>
                  <p>{role.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="resume-sidebar">
          <section className="resume-panel">
            <h3>Core skills</h3>
            {data.skills.map((category, index) => (
              <div className="skill-group" key={skillLabels[index]}>
                <h4>{skillLabels[index]}</h4>
                <div className="skill-tags">
                  {category.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </div>
            ))}
          </section>
          <section className="resume-panel languages-panel">
            <h3>Languages</h3>
            {data.languages.map((language) => (
              <p key={language.name}><strong>{language.name}</strong><span>{language.prof}</span></p>
            ))}
          </section>
        </aside>
      </div>
      <section className="education-section" aria-labelledby="education-heading">
        <div className="education-heading">
          <p className="eyebrow">Education</p>
          <h3 id="education-heading">A foundation in technology, cloud, and product development.</h3>
        </div>
        <div className="education-grid">
          {data.education.map((school) => (
            <article className="education-card" key={`${school.organization}-${school.graduation}`}>
              <span>{school.graduation}</span>
              <h4>{school.organization}</h4>
              <p>{school.title}</p>
              <small>{school.address}</small>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
};