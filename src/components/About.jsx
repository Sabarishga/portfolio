import { about } from "../data/portfolio.js";
import "../styles/About.css";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container two-column">
        <div>
          <h2>{about.heading}</h2>
          {about.paragraphs.map((paragraph) => (
            <p className="about__text" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <ul className="education">
          {about.education.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              {item.detail}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
