import React from "react";
import logo from "../assets/logoDB.png";
import "./index.css";

export const NavBar = () => {
  return (
    <header className="portfolio-nav">
      <a className="portfolio-brand" href="#landing" aria-label="Deepak Bhandari home">
        <span className="logo-mark" style={{ "--logo-image": `url(${logo})` }} aria-hidden="true" />
        <span>Deepak Bhandari</span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="#projects">Projects</a>
        <a href="#cvPage">Experience</a>
        <a href="#contact" className="portfolio-nav-cta">Contact</a>
      </nav>
    </header>
  );
};
