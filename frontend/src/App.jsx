import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import PetDetails from './components/PetDetails';
import LandingPage from './components/LandingPage';
import Footer from './components/Footer';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [username, setUsername] = useState(localStorage.getItem('username'));

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setIsAuthenticated(false);
    setUsername(null);
  };

  return (
    <Router>
      <div className="navbar">
        <Link to="/" className="navbar-brand">PetCare</Link>
        <div className="nav-links">
          {isAuthenticated ? (
            <>
              <span>Welcome, {username}</span>
              <button onClick={logout} className="btn btn-danger" style={{padding: "0.5rem 1rem", width: "auto", borderRadius: "2rem"}}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
      <div className="container">
        <Routes>
          <Route path="/login" element={<Login setAuth={setIsAuthenticated} setUsername={setUsername} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />
          <Route path="/pet/:id" element={
            <PrivateRoute>
              <PetDetails />
            </PrivateRoute>
          } />
          <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <LandingPage />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
