/*
Grownup Assignment
Last Edited by: J McCarrick 12/14/2025
*/

import React from 'react';

/**
 * RequirementsPage Component
 * Displays information about astronaut requirements and training.
 * Features:
 * - Basic requirements section (Education, Experience, Physical, Citizenship)
 * - Training program details
 * - Skills and qualities needed for astronauts
 * - Uses Bootstrap cards and list groups for organized information display
 */
const RequirementsPage: React.FC = () => {
  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <h1 className="display-4 text-center mb-5">Astronaut Requirements & Training</h1>
          
          <div className="card shadow mb-4">
            <div className="card-header bg-primary text-white">
              <h2 className="mb-0">Basic Requirements</h2>
            </div>
            <div className="card-body">
              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  <strong>Education:</strong> Bachelor's degree in engineering, biological science, 
                  physical science, computer science, or mathematics from an accredited institution.
                </li>
                <li className="list-group-item">
                  <strong>Experience:</strong> At least three years of related professional experience 
                  or at least 1,000 hours pilot-in-command time on jet aircraft.
                </li>
                <li className="list-group-item">
                  <strong>Physical Requirements:</strong> Height between 62 and 75 inches. 
                  Blood pressure not to exceed 140/90 measured in a sitting position. 
                  Vision must be correctable to 20/20 in each eye.
                </li>
                <li className="list-group-item">
                  <strong>Citizenship:</strong> Must be a U.S. citizen to apply to NASA's astronaut program.
                </li>
              </ul>
            </div>
          </div>

          <div className="card shadow mb-4">
            <div className="card-header bg-success text-white">
              <h2 className="mb-0">Training Program</h2>
            </div>
            <div className="card-body">
              <p className="card-text">
                Once selected, astronaut candidates undergo an intensive two-year training program that includes:
              </p>
              <div className="row">
                <div className="col-md-6">
                  <ul>
                    <li>Basic astronaut training</li>
                    <li>Spacewalk training (EVA)</li>
                    <li>Robotics training</li>
                    <li>Russian language classes</li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <ul>
                    <li>Survival training</li>
                    <li>Flight training</li>
                    <li>International Space Station systems</li>
                    <li>Scientific experiments training</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="card shadow">
            <div className="card-header bg-info text-white">
              <h2 className="mb-0">Skills & Qualities</h2>
            </div>
            <div className="card-body">
              <p className="card-text">
                Beyond the technical requirements, successful astronauts typically possess:
              </p>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <div className="card h-100">
                    <div className="card-body">
                      <h5 className="card-title">Teamwork</h5>
                      <p className="card-text">
                        Ability to work effectively in small, isolated teams for extended periods.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="card h-100">
                    <div className="card-body">
                      <h5 className="card-title">Problem Solving</h5>
                      <p className="card-text">
                        Quick thinking and adaptability in high-pressure situations.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="card h-100">
                    <div className="card-body">
                      <h5 className="card-title">Physical Fitness</h5>
                      <p className="card-text">
                        Excellent health and physical condition to handle the rigors of space travel.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequirementsPage;

