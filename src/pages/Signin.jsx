// Signin.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css'; // reuse the same CSS for layout consistency

const Signin = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Add validation logic here
    navigate('/welcome');
  };
  const goToWelcome = () => {
    navigate('/welcome'); // or '/dashboard' if that's your final screen
  };

  return (
    <div className="login-container">
      <div className="login-overlay">
        <h2 className="highlight-text" style={{ fontSize: "1.6rem", marginBottom: "28px" }}>
          Sign in to Continue Your <br /> <strong>Cosmic Journey</strong>
        </h2>

        <input className="input-box" type="email" placeholder="Email Address" />
        <input className="input-box" type="password" placeholder="Password" />

        <button className="btn email-btn" onClick={handleLogin}>Continue</button>

        <p className="register-link">
          Don’t have an account? <span style={{ color: "#f85f06", cursor: "pointer" }} onClick={() => navigate("/register")}>Register</span>
        </p>

        <p style={{ fontSize: "0.8rem", marginTop: "25px", color: "#bbb" }}>
          By proceeding, you agree to abide by our <a href="#" style={{ color: "#4d90fe" }}>Terms</a> and <a href="#" style={{ color: "#4d90fe" }}>Conditions</a>
        </p>
      </div>
    </div>
  );
};

export default Signin;
