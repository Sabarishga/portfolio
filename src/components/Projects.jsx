import { projects } from '../data/portfolio.js';
import '../styles/Projects.css';

function ProjectCard({ project }) {
  const { image, detailImage, links } = project;

  return (
    <article className="project">
      <div className="project__media">
        <img className="project__screenshot" {...image} />
        <img className="project__detail" {...detailImage} />
      </div>

      <div className="project__body">
        <h3>{project.title}</h3>
        {project.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="project__tech">
          <strong>Tech used:</strong> {project.tech.join(', ')}
        </p>
        <div className="button-row">
          {links.map((link, index) => (
            <a
              key={link.url}
              className={index === 0 ? 'btn btn--primary' : 'btn'}
              href={link.url}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
        {project.note && <p className="project__note">{project.note}</p>}
      </div>
    </article>
  );
}

function ProjectFacts({ facts }) {
  return (
    <div className="facts">
      {facts.map((fact) => (
        <div className="facts__item" key={fact.label}>
          <strong>{fact.value}</strong>
          <span>{fact.label}</span>
        </div>
      ))}
    </div>
  );
}

function ProjectSteps({ title, steps }) {
  return (
    <div className="steps-block">
      {title && <h3>{title}</h3>}
      <ol className="steps">
        {steps.map((step) => (
          <li key={step.title}>
            <strong>{step.title}</strong>
            {step.text}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Projects</h2>

        {projects.map((project) => (
          <div className="project-block" key={project.title}>
            <ProjectCard project={project} />
            {project.facts && <ProjectFacts facts={project.facts} />}
            {project.steps && <ProjectSteps title={project.stepsTitle} steps={project.steps} />}
          </div>
        ))}
      </div>
    </section>
  );
}
