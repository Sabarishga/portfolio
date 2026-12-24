import { useEffect, useRef, useState } from "react";
import { contact, profile } from "../data/portfolio.js";
import "../styles/Contact.css";

export default function Contact() {
  const [copyLabel, setCopyLabel] = useState("Copy email");
  const timerRef = useRef(null);

  // Clear the reset timer if the component unmounts.
  useEffect(() => () => clearTimeout(timerRef.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Copy failed");
    }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopyLabel("Copy email"), 2000);
  }

  return (
    <section id="contact" className="section">
      <div className="container two-column">
        <div>
          <h2>{contact.heading}</h2>
          <p className="contact__text">{contact.text}</p>
        </div>

        <ul className="contact__list">
          <li>
            <span className="contact__label">Email</span>
            <span className="button-row contact__email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button className="btn" type="button" onClick={copyEmail}>
                {copyLabel}
              </button>
            </span>
          </li>
          <li>
            <span className="contact__label">GitHub</span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              {profile.github.replace("https://", "")}
            </a>
          </li>
          <li>
            <span className="contact__label">LinkedIn</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              {profile.linkedin.replace("https://www.", "")}
            </a>
          </li>
          <li>
            <span className="contact__label">Resume</span>
            <a
              className="btn btn--primary"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              View resume (PDF)
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
