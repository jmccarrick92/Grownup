/*
Grownup Assignment
Last Edited by: J McCarrick 12/14/2025
*/

import React, { useState } from 'react';
import { Mission } from '../pages/MissionsPage';

/**
 * MissionTable Component
 * Displays a table of space missions with the ability to add and remove missions.
 * Features:
 * - Shows all missions in a responsive table format
 * - Toggleable form to add new missions
 * - Remove button for each mission
 * - Status badges with color coding (Completed, Active, Planned, Cancelled)
 * - Form validation for required fields
 */
interface MissionTableProps {
  missions: Mission[];
  onAddMission: (mission: Omit<Mission, 'id'>) => void;
  onRemoveMission: (id: number) => void;
}

const MissionTable: React.FC<MissionTableProps> = ({
  missions,
  onAddMission,
  onRemoveMission
}) => {
  // State to control form visibility
  const [showForm, setShowForm] = useState(false);
  // State to manage form input values
  const [formData, setFormData] = useState({
    name: '',
    year: new Date().getFullYear(),
    destination: '',
    duration: '',
    status: 'Planned'
  });

  // Handles form submission - validates and adds new mission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.destination && formData.duration) {
      onAddMission(formData);
      setFormData({
        name: '',
        year: new Date().getFullYear(),
        destination: '',
        duration: '',
        status: 'Planned'
      });
      setShowForm(false);
    }
  };

  // Handles input changes and updates form state
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'year' ? parseInt(value) || new Date().getFullYear() : value
    }));
  };

  return (
    <div className="card shadow-lg">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <h2 className="mb-0">Mission Database</h2>
        <button
          className="btn btn-light"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Mission'}
        </button>
      </div>
      
      {showForm && (
        <div className="card-body bg-light">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <label htmlFor="name" className="form-label">Mission Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-2">
                <label htmlFor="year" className="form-label">Year</label>
                <input
                  type="number"
                  className="form-control"
                  id="year"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                  min="1957"
                  max="2100"
                />
              </div>
              <div className="col-md-3">
                <label htmlFor="destination" className="form-label">Destination</label>
                <input
                  type="text"
                  className="form-control"
                  id="destination"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-2">
                <label htmlFor="duration" className="form-label">Duration</label>
                <input
                  type="text"
                  className="form-control"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  required
                  placeholder="e.g., 7 days"
                />
              </div>
              <div className="col-md-1">
                <label htmlFor="status" className="form-label">Status</label>
                <select
                  className="form-select"
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                >
                  <option value="Planned">Planned</option>
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            <div className="mt-3">
              <button type="submit" className="btn btn-success me-2">
                Add Mission
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card-body">
        {missions.length === 0 ? (
          <p className="text-center text-muted">No missions added yet. Click "Add Mission" to get started!</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Mission Name</th>
                  <th>Year</th>
                  <th>Destination</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {missions.map(mission => (
                  <tr key={mission.id}>
                    <td>{mission.id}</td>
                    <td><strong>{mission.name}</strong></td>
                    <td>{mission.year}</td>
                    <td>{mission.destination}</td>
                    <td>{mission.duration}</td>
                    <td>
                      <span
                        className={`badge ${
                          mission.status === 'Completed'
                            ? 'bg-success'
                            : mission.status === 'Active'
                            ? 'bg-primary'
                            : mission.status === 'Planned'
                            ? 'bg-warning'
                            : 'bg-danger'
                        }`}
                      >
                        {mission.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => onRemoveMission(mission.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MissionTable;

