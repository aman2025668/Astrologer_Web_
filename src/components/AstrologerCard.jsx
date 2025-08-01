// src/components/AstrologerCard.jsx
import React from "react";
import avatar from "../assets/astrologer-avatar.png";
import "./AstrologerCard.css";

const AstrologerCard = ({ astrologer }) => {
  return (
    <div className="astro-card">
      <div className="left-strip">
        <img
          src={avatar}
          alt="Astrologer"
          className="left-avatar"
        />
        <div className="astro-name">{astrologer.name}</div>
        <div className="astro-id">ID: {astrologer.id}</div>
        <div className="astro-rating">⭐ {astrologer.rating} ({astrologer.reviews} reviews)</div>
      </div>

      <div className="card-content">
        <p><strong>Languages:</strong> {astrologer.languages.join(", ")}</p>
        <p><strong>Consultations:</strong> {astrologer.consultations} members</p>
        <p><strong>Location:</strong> {astrologer.location}</p>
        <p><strong>Experience:</strong> {astrologer.experience} years</p>
        <div className="card-buttons">
          <button className="view-btn">View</button>
          <button className="edit-btn">Edit</button>
        </div>
      </div>
    </div>
  );
};

export default AstrologerCard;
