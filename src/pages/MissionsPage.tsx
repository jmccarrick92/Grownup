/*
Grownup Assignment
Last Edited by: J McCarrick 12/14/2025
*/

import React, { useState } from 'react';
import MissionTable from '../components/MissionTable';

/**
 * Mission interface defining the structure of a space mission
 */
export interface Mission {
  id: number;
  name: string;
  year: number;
  destination: string;
  duration: string;
  status: string;
}

/**
 * MissionsPage Component
 * Main page for managing and displaying space missions.
 * Features:
 * - Manages the state of all missions
 * - Provides initial sample missions (Apollo 11, Space Shuttle Discovery, etc.)
 * - Handles adding new missions with auto-generated IDs
 * - Handles removing missions from the list
 * - Renders the MissionTable component with mission data and handlers
 */
const MissionsPage: React.FC = () => {
  // State to store all missions, initialized with sample data
  const [missions, setMissions] = useState<Mission[]>([
    {
      id: 1,
      name: 'Apollo 11',
      year: 1969,
      destination: 'Moon',
      duration: '8 days',
      status: 'Completed'
    },
    {
      id: 2,
      name: 'Space Shuttle Discovery',
      year: 1984,
      destination: 'Low Earth Orbit',
      duration: '6 days',
      status: 'Completed'
    },
    {
      id: 3,
      name: 'Mars Perseverance',
      year: 2021,
      destination: 'Mars',
      duration: 'Ongoing',
      status: 'Active'
    },
    {
      id: 4,
      name: 'International Space Station',
      year: 1998,
      destination: 'Low Earth Orbit',
      duration: 'Continuous',
      status: 'Active'
    }
  ]);

  // Adds a new mission to the list with an auto-generated ID
  const handleAddMission = (mission: Omit<Mission, 'id'>) => {
    const newMission: Mission = {
      ...mission,
      id: Math.max(...missions.map(m => m.id), 0) + 1
    };
    setMissions([...missions, newMission]);
  };

  // Removes a mission from the list by its ID
  const handleRemoveMission = (id: number) => {
    setMissions(missions.filter(mission => mission.id !== id));
  };

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-lg-12">
          <h1 className="display-4 text-center mb-5">Space Missions</h1>
          <p className="lead text-center mb-5">
            Explore historic space missions and add your own dream missions to the list!
          </p>
          <MissionTable
            missions={missions}
            onAddMission={handleAddMission}
            onRemoveMission={handleRemoveMission}
          />
        </div>
      </div>
    </div>
  );
};

export default MissionsPage;

