/*
Grownup Assignment
Last Edited by: J McCarrick 12/14/2025
*/

import React from 'react';

/**
 * HomePage Component
 * The landing page of the application that introduces the astronaut dream theme.
 * Features:
 * - Welcome message and introduction to the app
 * - Personal story about childhood space fascination
 * - Three feature cards highlighting different aspects of the app
 * - Uses Bootstrap grid system for responsive layout
 */
const HomePage: React.FC = () => {
  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <div className="text-center mb-5">
            <h1 className="display-3 mb-4">🚀 My Dream to Become an Astronaut</h1>
            <p className="lead">
              When I was a child, I dreamed of exploring the stars and traveling through space.
              This app is a tribute to that childhood dream.
            </p>
          </div>
          
          <div className="card shadow-lg mb-4">
            <div className="card-body p-5">
              <h2 className="card-title mb-4">The Dream Begins</h2>
              <p className="card-text">
                From a young age, I was fascinated by space exploration. The idea of floating 
                in zero gravity, looking down at Earth from above, and exploring distant planets 
                captured my imagination. I would spend hours reading about astronauts, space missions, 
                and the mysteries of the universe.
              </p>
              <p className="card-text">
                While I may not have become an astronaut, that childhood dream instilled in me 
                a sense of wonder, curiosity, and the belief that anything is possible if you 
                reach for the stars.
              </p>
            </div>
          </div>

          <div className="row mt-4">
            <div className="col-md-4 mb-3">
              <div className="card h-100">
                <div className="card-body text-center">
                  <h3 className="card-title">🌌 Space Exploration</h3>
                  <p className="card-text">
                    Learn about the requirements and training needed to become an astronaut.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card h-100">
                <div className="card-body text-center">
                  <h3 className="card-title">🛸 Historic Missions</h3>
                  <p className="card-text">
                    Explore famous space missions and add your own dream missions.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card h-100">
                <div className="card-body text-center">
                  <h3 className="card-title">👨‍🚀 Personal Journey</h3>
                  <p className="card-text">
                    Discover more about my childhood interest in space.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

