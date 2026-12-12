
import { useState } from 'react';
import {
  FiMenu,
  FiX,
  FiShoppingBag
} from 'react-icons/fi';

function Navbar({ cartCount, openCart }) {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <a href="#home" className="logo">
        VELVET<span>SHAKE.</span>
      </a>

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

      <div className="nav-actions">

        <button
          className="cart-button"
          onClick={openCart}
          aria-label={`Open cart, ${cartCount} items`}
        >
          <FiShoppingBag />
          <span>{cartCount}</span>
        </button>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
