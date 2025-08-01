// src/pages/Welcome.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Welcome.css";

const Welcome = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/dashboard");
  };

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <img
          src="/your-logo.png" // Make sure this image exists in /public
          alt="Welcome"
          className="welcome-image"
        />
        <p className="welcome-quote">
          <em>“Lorem ipsum dolor sit amet, consectetur adipiscing elit”</em>
        </p>
        <button className="btn email-btn" onClick={handleStart}>
          Get Started
        </button>
        <p className="footer-note">
          By proceeding, you agree to abide by our <a href="#">Terms</a> and{" "}
          <a href="#">Conditions</a>
        </p>
      </div>
    </div>
  );
};

export default Welcome;
