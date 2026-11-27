import React from "react";

// Served from public/ so it keeps a stable, shareable URL:
// https://hieu-van-nguyen.github.io/portfolio/cv.pdf
// BASE_URL is "/portfolio/" (the `base` in vite.config.js).
const CV_URL = `${import.meta.env.BASE_URL}cv.pdf`;

const CTA = () => {
  return (
    <div className="cta">
      <a href={CV_URL} download="Hieu-Van-Nguyen-CV.pdf" className="btn">
        Download CV
      </a>
      <a href="#contact" className="btn btn-primary">
        Contact Me
      </a>
    </div>
  );
};

export default CTA;
