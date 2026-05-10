import { useState } from "react";
import { Link } from "react-router-dom";

import "./Header.css";
export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="navbar-brand">Umair.dev</Link>

        <button className="hamburger" onClick={() => setOpen(o => !o)}>
          ☰
        </button>

        <div className={`nav-menu ${open ? "open" : ""}`}>
          <ul className="nav-links">
            <li><Link to="/skil"   onClick={() => setOpen(false)}>Skills</Link></li>
            <li><Link to="/portfolio" onClick={() => setOpen(false)}>Projects</Link></li>
            <li><Link to="/contact"  onClick={() => setOpen(false)}>Contact</Link></li>
          </ul>
          <Link to="/contact" className="btn-hire" onClick={() => setOpen(false)}>Hire Me</Link>
        </div>
      </div>
    </nav>
  );
}