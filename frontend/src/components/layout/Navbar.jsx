
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Brand Logo */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-name">THE JUNGLE</span>
          <span className="brand-subtitle">RESTAURANT & BAR</span>
        </Link>

        {/* Navigation Links */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>

          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            Our Story
          </NavLink>

          <NavLink to="/menu" onClick={closeMenu}>
            Menu
          </NavLink>

          <NavLink to="/experience" onClick={closeMenu}>
            Experience
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          {/* Mobile Reservation Button */}
          <Link
            to="/reservation"
            className="mobile-booking"
            onClick={closeMenu}
          >
            Reserve a Table <ArrowUpRight size={16} />
          </Link>

        </nav>

        {/* Desktop Reservation Button */}
        <Link to="/reservation" className="navbar-booking">
          Reserve a Table <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
