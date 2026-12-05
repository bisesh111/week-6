import { NavLink } from "react-router-dom";
import { useSettings } from "../hooks/useSettings.js";

export default function Navbar() {
  const { theme, toggleTheme } = useSettings();

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <span className="navbar__brand">Skycast</span>
        <nav aria-label="Main navigation">
          <ul className="navbar__links">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>
        <button type="button" className="btn btn--ghost" onClick={toggleTheme}>
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
      </div>
    </header>
  );
}
