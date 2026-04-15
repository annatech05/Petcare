import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiCall } from '../api';

function Register() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiCall('/auth/register', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="glass-card centered-card">
      <h2 className="text-center">Create an Account</h2>
      {error && <div style={{color: 'var(--danger)', marginBottom: '1rem'}}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Choose a Username" required 
               onChange={e => setFormData({...formData, username: e.target.value})} />
        <input type="password" placeholder="Choose a Password" required 
               onChange={e => setFormData({...formData, password: e.target.value})} />
        <button type="submit" className="btn btn-primary">Register</button>
      </form>
      <div className="text-center mt-4">
        Already have an account? <Link to="/login">Login</Link>
      </div>
    </div>
  );
}
export default Register;
