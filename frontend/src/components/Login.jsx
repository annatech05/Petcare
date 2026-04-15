import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiCall } from '../api';

function Login({ setAuth, setUsername }) {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      localStorage.setItem('token', res.token);
      localStorage.setItem('username', res.username);
      setAuth(true);
      setUsername(res.username);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="glass-card centered-card">
      <h2 className="text-center">Login to PetCare</h2>
      {error && <div style={{color: 'var(--danger)', marginBottom: '1rem'}}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" required 
               onChange={e => setFormData({...formData, username: e.target.value})} />
        <input type="password" placeholder="Password" required 
               onChange={e => setFormData({...formData, password: e.target.value})} />
        <button type="submit" className="btn btn-primary">Login</button>
      </form>
      <div className="text-center mt-4">
        Need an account? <Link to="/register">Register</Link>
      </div>
    </div>
  );
}
export default Login;
