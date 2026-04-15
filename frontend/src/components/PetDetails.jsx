import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiCall } from '../api';

function PetDetails() {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [vaccinations, setVaccinations] = useState([]);
  const [newVac, setNewVac] = useState({ name: '', dateAdministered: '', nextDueDate: '' });

  const fetchData = async () => {
    try {
      const petData = await apiCall(`/pets/${id}`);
      setPet(petData);
      const vacData = await apiCall(`/vaccinations/pet/${id}`);
      setVaccinations(vacData || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleAddVac = async (e) => {
    e.preventDefault();
    try {
      await apiCall(`/vaccinations/pet/${id}`, {
        method: 'POST',
        body: JSON.stringify(newVac)
      });
      setNewVac({ name: '', dateAdministered: '', nextDueDate: '' });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteVac = async (vacId) => {
    try {
      await apiCall(`/vaccinations/${vacId}`, { method: 'DELETE' });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (!pet) return <div>Loading...</div>;

  return (
    <div>
      <Link to="/dashboard" style={{marginBottom: '1rem', display: 'inline-block'}}>&larr; Back to Dashboard</Link>
      <h2>{pet.name}'s Profile</h2>
      <div className="glass-card mb-4" style={{display: 'flex', gap: '2rem'}}>
        <div>
          <p><strong>Species:</strong> {pet.species}</p>
          <p><strong>Breed:</strong> {pet.breed}</p>
        </div>
      </div>

      <div className="glass-card mb-4">
        <h3 style={{color: 'var(--accent)', marginBottom: '1.5rem'}}>Add Vaccination Record</h3>
        <form onSubmit={handleAddVac} className="inline-form">
          <input type="text" placeholder="Vaccine Name" value={newVac.name} required 
                 onChange={e => setNewVac({...newVac, name: e.target.value})} />
          <input type="date" placeholder="Date Administered" value={newVac.dateAdministered} required 
                 onChange={e => setNewVac({...newVac, dateAdministered: e.target.value})} title="Date Administered" />
          <input type="date" placeholder="Next Due Date" value={newVac.nextDueDate} 
                 onChange={e => setNewVac({...newVac, nextDueDate: e.target.value})} title="Next Due Date" />
          <button type="submit" className="btn btn-primary">Add Record</button>
        </form>
      </div>

      <h3>Vaccination History</h3>
      <div className="grid-list">
        {vaccinations.length === 0 ? <p>No vaccinations recorded.</p> : null}
        {vaccinations.map(vac => (
          <div key={vac.id} className="item-card">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <h4 style={{margin: 0, color: 'var(--text-main)'}}>{vac.name}</h4>
              <button onClick={() => handleDeleteVac(vac.id)} className="btn btn-danger" style={{padding: '0.4rem 0.6rem', width: 'auto', fontSize: '0.8rem', borderRadius: '50%'}}>X</button>
            </div>
            <p style={{margin: '0.5rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.9rem'}}>Given: <span className="status-badge success">{vac.dateAdministered}</span></p>
            {vac.nextDueDate && <p style={{margin: '0.5rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.9rem'}}>Next Due: <span className="status-badge">{vac.nextDueDate}</span></p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PetDetails;
