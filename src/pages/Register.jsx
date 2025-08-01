import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault(); // Prevents page refresh
    // You can add validation here if needed
    navigate('/signin'); // Navigate to Sign In page
  };

  return (
    <div className="register-container">
      <form className="register-card" onSubmit={handleContinue}>
        <h2>Start Your Astrological Journey <strong>Register Now!</strong></h2>

        <input type="email" placeholder="Email Address" className="input-box" required />
        <input type="password" placeholder="Password" className="input-box" required />
        <input type="password" placeholder="Confirm Password" className="input-box" required />

        <button type="submit" className="btn email-btn">Continue</button>

        <button type="button" className="btn google-btn">🔵 Sign Up with Google</button>
        <button type="button" className="btn apple-btn">🍎 Sign Up with Apple</button>

        <p className="register-link">
          Already have an account? <span onClick={() => navigate('/')}>Sign In</span>
        </p>

        <p className="footer-note">
          By proceeding, you agree to abide by our <a href="#">Terms and Conditions</a>
        </p>
      </form>
    </div>
  );
};

export default Register;
