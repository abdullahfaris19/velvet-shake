
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <a href="#home" className="logo">
        VELVET<span>SHAKE.</span>
      </a>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

      <div className={`nav-links ${menuOpen ? 'active' : ''}`}>

        <a href="#home" onClick={() => setMenuOpen(false)}>
          Home
        </a>

        <a href="#flavours" onClick={() => setMenuOpen(false)}>
          Flavours
        </a>

        <a href="#customise" onClick={() => setMenuOpen(false)}>
          Customise
        </a>

        <a href="#story" onClick={() => setMenuOpen(false)}>
          Our Story
        </a>

      </div>

      <a href="#flavours" className="nav-btn">
        Explore Menu ↗
      </a>

    </nav>
  );
}

export default Navbar;
