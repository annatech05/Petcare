import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer-layout">
      <div className="footer-content container">
        <div className="footer-brand">
          <Link to="/" className="navbar-brand">PetCare</Link>
          <p className="text-muted" style={{marginTop: '1rem'}}>Premium vaccination and health tracking for your furry best friends.</p>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Contact Support</a>
          </div>
          <div className="footer-column">
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="text-muted">&copy; {new Date().getFullYear()} PetCare Systems Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
