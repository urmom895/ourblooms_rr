
import { useState } from 'react'
import { Link } from 'react-router-dom'

import hamburger from '../assets/Navbar/hamburger.png'
import close from '../assets/Navbar/close.png'

import '../styles/Navbar.css'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className="navbar">

            <Link
                to="/"
                className="navbar-logo"
                onClick={() => setMenuOpen(false)}
            >
                Jannat
            </Link>

            <button
                className="menu-button"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <img
                    src={menuOpen ? close : hamburger}
                    alt="Menu"
                />
            </button>

            <div className={menuOpen ? 'nav-links active' : 'nav-links'}>

                <Link to="/" onClick={() => setMenuOpen(false)}>
                    HOME
                </Link>

                <Link to="/about" onClick={() => setMenuOpen(false)}>
                    ABOUT
                </Link>

                <Link to="/gallery" onClick={() => setMenuOpen(false)}>
                    GALLERY
                </Link>

                <Link to="/signup" onClick={() => setMenuOpen(false)}>
                    SIGN UP
                </Link>

            </div>
        </nav>
    )
}

export default Navbar
