import React, { useState } from "react";
import "../css/Navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <NavLink to="/">🎬 MovieApp</NavLink>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Menu"
      >
        ☰
      </button>

      <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="/favorite" className="nav-link">
          Favorites ❤️
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
