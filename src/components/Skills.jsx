import { skills, skillsNote } from '../data/portfolio.js';
import '../styles/Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills">
          {skills.map((skill) => (
            <div className="skills__group" key={skill.group}>
              <h3>{skill.group}</h3>
              <ul className="skills__list">
                {skill.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="skills__note">{skillsNote}</p>
      </div>
    </section>
  );
}
