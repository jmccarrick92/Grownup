/*
Grownup Assignment
Last Edited by: J McCarrick 12/14/2025
*/

import React from 'react';

/**
 * AboutPage Component
 * Displays personal information about the childhood dream of becoming an astronaut.
 * Features:
 * - Personal narrative about space fascination
 * - Inspiration sources (Moon Landing, Science Fiction, Universe, Real Astronauts)
 * - Reflection on how the dream influenced personal growth
 * - Uses Bootstrap cards for organized content display
 */
const AboutPage: React.FC = () => {
  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <h1 className="display-4 text-center mb-5">About My Childhood Dream</h1>
          
          <div className="card shadow-lg mb-4">
            <div className="card-body p-5">
              <h2 className="card-title mb-4">The Spark</h2>
              <p className="card-text">
                My fascination with space began at a very young age. I remember watching documentaries 
                about the Apollo missions, reading books about the solar system, and spending countless 
                nights looking up at the stars, wondering what it would be like to travel among them.
              </p>
            </div>
          </div>

          <div className="card shadow-lg mb-4">
            <div className="card-body p-5">
              <h2 className="card-title mb-4">What Inspired Me</h2>
              <ul className="list-unstyled">
                <li className="mb-3">
                  <h5>🌙 The Moon Landing</h5>
                  <p>
                    Learning about Neil Armstrong and Buzz Aldrin's historic first steps on the moon 
                    showed me that humanity could achieve the seemingly impossible.
                  </p>
                </li>
                <li className="mb-3">
                  <h5>🛸 Science Fiction</h5>
                  <p>
                    Movies and books about space exploration fueled my imagination and made me dream 
                    of being part of future space missions.
                  </p>
                </li>
                <li className="mb-3">
                  <h5>🔭 The Universe</h5>
                  <p>
                    Understanding the vastness of space and the mysteries it holds made me want to 
                    be an explorer of the final frontier.
                  </p>
                </li>
                <li className="mb-3">
                  <h5>👨‍🚀 Real Astronauts</h5>
                  <p>
                    Reading about the lives and careers of real astronauts inspired me to believe 
                    that with dedication and hard work, I could achieve my dreams.
                  </p>
                </li>
              </ul>
            </div>
          </div>

          <div className="card shadow-lg">
            <div className="card-body p-5">
              <h2 className="card-title mb-4">The Dream Lives On</h2>
              <p className="card-text">
                While my career path may have taken me in a different direction, my childhood dream 
                of becoming an astronaut has never truly faded. It taught me valuable lessons about 
                curiosity, perseverance, and the importance of dreaming big. This app is a way to 
                celebrate that dream and share the wonder of space exploration with others.
              </p>
              <p className="card-text">
                Even if I never make it to space myself, I continue to follow space missions, 
                celebrate new discoveries, and remain inspired by the brave men and women who 
                venture into the unknown for all of humanity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

