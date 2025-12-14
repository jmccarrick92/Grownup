/*
Grownup Assignment
Last Edited by: J McCarrick 12/14/2025
*/

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Navbar Component
 * Provides navigation links to different pages in the application.
 * Features:
 * - Responsive navigation bar with Bootstrap styling
 * - Active link highlighting based on current route
 * - Links to Home, Requirements, Missions, and About pages
 * - Collapsible menu for mobile devices
 */
const Navbar: React.FC = () => {
  // Get current location to highlight active nav link
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          🚀 Astronaut Dream
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                to="/"
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${location.pathname === '/requirements' ? 'active' : ''}`}
                to="/requirements"
              >
                Requirements
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${location.pathname === '/missions' ? 'active' : ''}`}
                to="/missions"
              >
                Missions
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
                to="/about"
              >
                About
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

