import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <div className="login-heading">
        <h1 className="highlight-text">Master Astrology From<br />The Stars</h1>
        <p>Join our expert-led course and explore astrology from basics to mastery.</p>
      </div>
      <div className="login-overlay">
        <p>
          By continuing, you agree to our <a href="#">Terms & Privacy</a>. Learn more in our <a href="#">Cookie Policy</a>
        </p>
        <button className="btn email-btn" onClick={() => navigate('/register')}>📧 Sign in with Email</button>
        <button className="btn google-btn">🔵 Sign in with Google</button>
        <p className="register-link">
          Don’t have an account? <span onClick={() => navigate('/register')}>Register</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
