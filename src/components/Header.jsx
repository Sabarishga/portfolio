import { navLinks, profile } from '../data/portfolio.js';
import '../styles/Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="header__logo" href="#top">
          {profile.shortName}
        </a>
        <nav className="header__nav" aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
