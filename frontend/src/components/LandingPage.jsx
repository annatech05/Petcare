import React from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-text">
          <span className="status-badge success" style={{marginBottom: '1rem', display: 'inline-block'}}>✨ Introducing AI Health Tracking</span>
          <h1 className="hero-title">Keep Your Best Friend <br/>Happy & Healthy.</h1>
          <p className="hero-subtitle">
            The all-in-one platform to track vaccinations, schedule appointments, and manage your pet's healthcare with love and precision.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary" style={{padding: '1rem 2rem', fontSize: '1.25rem', width: 'auto'}}>Get Started Free</Link>
            <Link to="/login" className="btn" style={{background: 'rgba(255,255,255,0.7)', padding: '1rem 2rem', fontSize: '1.25rem', marginLeft: '1rem', width: 'auto', border: '1px solid rgba(0,0,0,0.1)'}}>Sign In</Link>
          </div>
        </div>
        <div className="hero-image-container">
          <img src="/hero_splash.png" alt="Happy Pet Health" className="floating-img" />
        </div>
      </div>

      <div className="features-section container">
        <h2 className="text-center" style={{marginBottom: '3rem', fontSize: '2.5rem', fontWeight: 700}}>Why Choose PetCare?</h2>
        <div className="grid-list">
          <div className="glass-card text-center item-card" style={{padding: '2.5rem'}}>
            <h3 style={{fontSize: '3rem', marginBottom: '1rem', marginTop: 0}}>📅</h3>
            <h4>Smart Reminders</h4>
            <p className="text-muted">Never miss a vaccination due date again with our automated schedule tracking.</p>
          </div>
          <div className="glass-card text-center item-card" style={{padding: '2.5rem', animationDelay: '0.2s'}}>
            <h3 style={{fontSize: '3rem', marginBottom: '1rem', marginTop: 0}}>🩺</h3>
            <h4>Premium Vet Access</h4>
            <p className="text-muted">Instantly share and review your pet profiles with top-tier veterinary professionals.</p>
          </div>
          <div className="glass-card text-center item-card" style={{padding: '2.5rem', animationDelay: '0.4s'}}>
            <h3 style={{fontSize: '3rem', marginBottom: '1rem', marginTop: 0}}>🔒</h3>
            <h4>100% Secure</h4>
            <p className="text-muted">Your pet's medical data is encrypted and securely stored in our cloud infrastructure.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
