import React, { useContext } from "react";
import { JsonContext } from "../App";
import "./index.css";

export const Footer = () => {
  const data = useContext(JsonContext);

  return (
    <footer className="portfolio-footer">
      <p>© {new Date().getFullYear()} {data.name}. Built with React.</p>
      <a href={`mailto:${data.email}`}>{data.email}</a>
    </footer>
  );
};