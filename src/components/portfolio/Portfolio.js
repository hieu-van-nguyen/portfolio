import React from "react";
import "./portfolio.css";
import IMG1 from "../../assets/portfolio1.png";
import IMG2 from "../../assets/portfolio2.png";
import IMG3 from "../../assets/portfolio3.png";
import IMG4 from "../../assets/portfolio4.png";
import IMG5 from "../../assets/portfolio5.png";
import IMG6 from "../../assets/portfolio6.png";

const data = [
  {
    id: 1,
    image: IMG1,
    title: "Task Manager",
    github: "https://github.com/hieu-van-nguyen/task-manager",
    demo: "https://task-manager-f3136.web.app/"
  },
  {
    id: 2,
    image: IMG2,
    title: "Coding Platform",
    github: "https://github.com/hieu-van-nguyen/coding-platform",
    demo: "https://coding-platform-e2e52.web.app/"
  },
  {
    id: 3,
    image: IMG1,
    title: "Task Manager",
    github: "https://github.com/hieu-van-nguyen/task-manager",
    demo: "https://task-manager-f3136.web.app/"
  },
  {
    id: 4,
    image: IMG1,
    title: "Task Manager",
    github: "https://github.com/hieu-van-nguyen/task-manager",
    demo: "https://task-manager-f3136.web.app/"
  },
  {
    id: 5,
    image: IMG1,
    title: "Task Manager",
    github: "https://github.com/hieu-van-nguyen/task-manager",
    demo: "https://task-manager-f3136.web.app/"
  },
  {
    id: 6,
    image: IMG1,
    title: "Task Manager",
    github: "https://github.com/hieu-van-nguyen/task-manager",
    demo: "https://task-manager-f3136.web.app/"
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio">
      <h5>My Recent Work</h5>
      <h2>Portfolio</h2>
      <div className="container portfolio__container">
        {data.map(({ id, image, title, github, demo }) => {
          return (
            <article key={id} className="portfolio__item">
              <div className="portfolio__item-image">
                <img src={image} alt={title} />
              </div>
              <h3>{title}</h3>
              <div className="portfolio__item-cta">
                <a href={github} className="btn" target="_blank">
                  Github
                </a>
                <a href={demo} className="btn btn-primary" target="_blank">
                  Live Demo
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Portfolio;
