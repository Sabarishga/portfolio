import { profile } from '../data/portfolio.js';
import LayerStack from './LayerStack.jsx';
import '../styles/Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div>
          <h1>{profile.name}</h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__intro">{profile.intro}</p>
          <div className="button-row">
            <a className="btn btn--primary" href="#projects">
              See my projects
            </a>
            <a className="btn" href="#contact">
              Contact me
            </a>
          </div>
        </div>
        <div className="hero__visual">
          <LayerStack />
        </div>
      </div>
    </section>
  );
}
