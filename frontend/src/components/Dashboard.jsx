import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiCall } from '../api';

function Dashboard() {
  const [pets, setPets] = useState([]);
  const [newPet, setNewPet] = useState({ name: '', species: '', breed: '' });

  const fetchPets = async () => {
    try {
      const data = await apiCall('/pets');
      setPets(data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPets();
  }, []);

  const handleAddPet = async (e) => {
    e.preventDefault();
    try {
      await apiCall('/pets', {
        method: 'POST',
        body: JSON.stringify(newPet)
      });
      setNewPet({ name: '', species: '', breed: '' });
      fetchPets();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeletePet = async (id) => {
    try {
      await apiCall(`/pets/${id}`, { method: 'DELETE' });
      fetchPets();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Main Content Area */}
      <div>
        <div className="stats-row" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem'}}>
          <div className="glass-card text-center" style={{padding: '1.5rem'}}>
            <h2 style={{color: 'var(--accent)', fontSize: '2.5rem', margin: 0}}>{pets.length}</h2>
            <p className="text-muted" style={{margin: 0, fontWeight: 600}}>Registered Pets</p>
          </div>
          <div className="glass-card text-center" style={{padding: '1.5rem'}}>
            <h2 style={{color: 'var(--success)', fontSize: '2.5rem', margin: 0}}>100%</h2>
            <p className="text-muted" style={{margin: 0, fontWeight: 600}}>Health Score</p>
          </div>
          <div className="glass-card text-center" style={{padding: '1.5rem'}}>
            <h2 style={{color: 'var(--danger)', fontSize: '2.5rem', margin: 0}}>0</h2>
            <p className="text-muted" style={{margin: 0, fontWeight: 600}}>Overdue Vaccines</p>
          </div>
        </div>

        <h2 style={{fontSize: '2rem', marginBottom: '1.5rem'}}>My Pets</h2>
      <div className="glass-card mb-4">
        <h3 style={{color: 'var(--accent)', marginBottom: '1.5rem'}}>Add a New Pet 🐾</h3>
        <form onSubmit={handleAddPet} className="inline-form">
          <input type="text" placeholder="Name" value={newPet.name} required 
                 onChange={e => setNewPet({...newPet, name: e.target.value})} />
          <input type="text" placeholder="Species (e.g. Dog)" value={newPet.species} required 
                 onChange={e => setNewPet({...newPet, species: e.target.value})} />
          <input type="text" placeholder="Breed" value={newPet.breed} 
                 onChange={e => setNewPet({...newPet, breed: e.target.value})} />
          <button type="submit" className="btn btn-primary">Add Pet</button>
        </form>
      </div>

      <div className="grid-list">
        {pets.length === 0 ? (
          <div className="empty-state" style={{gridColumn: '1 / -1'}}>
            <img src="/empty_pets.png" alt="No pets yet" />
            <h3 style={{color: 'var(--text-main)'}}>It's looking a little empty here!</h3>
            <p style={{color: 'var(--text-muted)'}}>Add your first pet above to get started tracking their vaccinations.</p>
          </div>
        ) : null}
        {pets.map(pet => (
          <div key={pet.id} className="item-card">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <h3 style={{margin: 0, color: 'var(--text-main)'}}><Link to={`/pet/${pet.id}`}>{pet.name}</Link></h3>
              <button onClick={() => handleDeletePet(pet.id)} className="btn btn-danger" style={{padding: '0.4rem 0.6rem', width: 'auto', fontSize: '0.8rem', borderRadius: '50%'}}>X</button>
            </div>
            <p style={{color: 'var(--text-muted)'}}>{pet.species} - {pet.breed}</p>
            <Link to={`/pet/${pet.id}`} className="btn btn-primary" style={{marginTop: '1rem', display: 'block'}}>View Profile</Link>
          </div>
        ))}
      </div>
      </div>

      {/* Sidebar Area */}
      <div>
        <div className="sidebar-card">
          <img src="/doctor_profile.png" alt="Doctor Profile" className="profile-img" />
          <h3 style={{color: 'var(--text-main)', marginBottom: '0.5rem'}}>Meet Our Top Vet</h3>
          <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem'}}>Dr. Sarah Jenkins has over 15 years of experience in feline and canine immunology.</p>
          <button className="btn btn-primary" style={{padding: '0.6rem', fontSize: '0.9rem'}}>Book Consultation</button>
        </div>

        <div className="sidebar-card">
          <img src="/customer_support.png" alt="Customer Support" className="profile-img" />
          <h3 style={{color: 'var(--text-main)', marginBottom: '0.5rem'}}>Need Help?</h3>
          <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem'}}>Our premium customer care team is available 24/7 to assist with your records.</p>
          <button className="btn btn-primary" style={{padding: '0.6rem', fontSize: '0.9rem', background: '#3b82f6'}}>Live Chat</button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
