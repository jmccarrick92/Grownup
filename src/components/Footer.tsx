/*
Grownup Assignment
Last Edited by: J McCarrick 12/14/2025
*/

import React from 'react';

/**
 * Footer Component
 * Displays a simple footer at the bottom of the page with copyright information
 * and a motivational message. Uses Bootstrap classes for styling.
 */
const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container">
        <div className="row">
          <div className="col-md-12 text-center">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} Astronaut Dream App. 
              Reach for the stars! 🌟
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

