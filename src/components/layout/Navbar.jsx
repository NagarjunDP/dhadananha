import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Phone } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : 'navbar-transparent'} ${isMobileMenuOpen ? 'menu-is-open' : ''}`}>
      <div className="container nav-container">
        {/* Desktop Left Links */}
        <ul className="nav-links desktop-only">
          {navLinks.slice(0, 3).map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Centered Circular Logo */}
        <Link to="/" className="logo-wrapper">
          <img
            src="/loogoo.jpg"
            alt="Dhada Nanha Weddings"
            className="brand-logo"
          />
        </Link>

        {/* Navigation Toggle - Mobile Only */}
        <button
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Navigation"
        >
          <Menu size={28} />
        </button>

        {/* Desktop Right Links/Actions */}
        <div className="nav-actions desktop-only">
          <ul className="nav-links">
            {navLinks.slice(3).map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="nav-extra">
            <a
              href="https://www.instagram.com/dhadananha"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-instagram"
            >
              <Instagram size={18} />
            </a>
            <Link to="/contact" className="btn-luxury">
              PLAN NOW
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <button className="mobile-close" onClick={() => setIsMobileMenuOpen(false)}>
          <X size={32} />
        </button>

        <div className="mobile-menu-content">
          <ul className="mobile-nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} onClick={() => setIsMobileMenuOpen(false)}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-footer">
            <Link to="/contact" className="btn-luxury menu-btn" onClick={() => setIsMobileMenuOpen(false)}>
              PLAN NOW
            </Link>
            <div className="social-links">
              <a href="https://www.instagram.com/Dhada Nanhaigsh=Z244ZjF0eDhwNnRk" target="_blank" rel="noopener noreferrer"><Instagram size={24} /></a>
              <a href="tel:+917976156059"><Phone size={24} /></a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          padding: 20px 0;
        }

        .navbar-scrolled {
          padding: 10px 0;
        }

        .nav-container {
          background: ${!isScrolled ? 'rgba(0, 0, 0, 0.2)' : 'rgba(10, 10, 10, 0.95)'};
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 100px;
          padding: 0 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.5s ease;
          position: relative;
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          height: 80px;
        }

        .navbar-scrolled .nav-container {
          height: 70px;
          width: 95%;
          border-color: rgba(198, 167, 94, 0.3);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
        }

        .logo-wrapper {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 20;
          transition: all 0.5s ease;
        }

        .navbar-scrolled .logo-wrapper {
          transform: translate(-50%, -50%) scale(0.9);
        }

        .brand-logo {
          height: 70px;
          width: 70px;
          object-fit: contain;
          border-radius: 50%;
          background: #fff;
          padding: 8px;
          box-sizing: border-box;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          transition: all 0.5s ease;
        }

        .navbar-scrolled .brand-logo {
          height: 75px;
          width: 75px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        /* Nav links on either side of centered logo */
        .desktop-only {
          flex: 1;
          display: flex;
          align-items: center;
        }

        .nav-links.desktop-only:first-of-type {
          justify-content: flex-start;
          padding-right: 60px;
        }

        .nav-actions.desktop-only {
          justify-content: flex-end;
          padding-left: 60px;
        }

        .nav-extra {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-left: 30px;
          padding-left: 30px;
          border-left: 1px solid rgba(255, 255, 255, 0.1);
          height: 30px;
        }

        .nav-instagram {
          color: #FFFFFF;
          opacity: 0.7;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
        }

        .nav-instagram:hover {
          opacity: 1;
          color: #C6A75E;
          transform: translateY(-2px);
        }

        .nav-link {
          font-family: var(--font-ui);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.25em;
          color: #FFFFFF;
          text-decoration: none;
          opacity: 0.7;
          position: relative;
          padding: 10px 0;
          transition: 0.3s ease;
        }

        .nav-link:hover, .nav-link.active { opacity: 1; color: #C6A75E; }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px; left: 0;
          width: 0; height: 1px;
          background: #C6A75E;
          transition: 0.4s ease;
        }

        .nav-link:hover::after, .nav-link.active::after { width: 100%; }

        .btn-luxury {
          background: transparent;
          border: 1px solid #C6A75E;
          padding: 12px 28px;
          color: #C6A75E;
          border-radius: 100px;
          text-decoration: none;
          font-family: var(--font-ui);
          font-size: 10px;
          letter-spacing: 0.2em;
          transition: all 0.4s ease;
          text-wrap: nowrap;
          display: inline-flex;
          align-items: center;
        }

        .btn-luxury:hover {
          background: #C6A75E;
          color: #000;
          box-shadow: 0 0 25px rgba(198, 167, 94, 0.4);
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: #FFFFFF;
          cursor: pointer;
        }

        @media (max-width: 992px) {
          .navbar { padding: 10px 0; }
          
          .nav-container {
            width: 92%;
            height: 55px;
            padding: 0 15px;
          }

          .desktop-only { display: none !important; }

          .mobile-toggle {
            display: block;
            position: relative;
            z-index: 30;
          }

          .logo-wrapper {
            height: 60px;
            width: 60px;
          }

          .brand-logo {
            height: 100%;
            width: 100%;
            padding: 6px;
          }
        }

        /* Mobile Menu */
        .mobile-menu {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100vh;
          background: #0A0A0A;
          z-index: 2001;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          transform: translateY(-100%);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .mobile-menu.open { transform: translateY(0); }

        .mobile-close {
          position: absolute;
          top: 30px; right: 30px;
          background: none; border: none; color: white;
          cursor: pointer;
        }

        .mobile-nav-links {
          list-style: none;
          padding: 0;
          text-align: center;
        }

        .mobile-nav-links li { margin: 25px 0; }

        .mobile-nav-links a {
          font-family: var(--font-display);
          font-size: 32px;
          color: white;
          text-decoration: none;
          transition: 0.3s;
        }

        .mobile-nav-links a:hover { color: #C6A75E; }

        .mobile-menu-footer {
          margin-top: 50px;
          width: 80%;
          max-width: 300px;
          text-align: center;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 25px;
          margin-top: 30px;
        }

        .social-links a { color: white; transition: 0.3s; }
        .social-links a:hover { color: #C6A75E; }
      `}</style>
    </nav>
  );
};

export default Navbar;
