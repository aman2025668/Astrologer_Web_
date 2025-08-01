import React from "react";
import { useParams } from "react-router-dom";
import "./AstrologerProfile.css";

const AstrologerProfile = () => {
  const { id } = useParams();

  // Dummy data — will replace with API later
  const astrologer = {
    id: id,
    name: "Ritwik Sharma",
    languages: ["Hindi", "English"],
    consultations: 520,
    location: "Mumbai, IN",
    experience: 5,
    rating: 4.9,
    reviews: 1200,
    email: "ritwik@example.com",
    phone: "+91 9876543210",
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <img
          className="profile-img"
          src="https://via.placeholder.com/100"
          alt={astrologer.name}
        />
        <h2>{astrologer.name}</h2>
        <p><strong>ID:</strong> {astrologer.id}</p>
        <p><strong>Languages:</strong> {astrologer.languages.join(", ")}</p>
        <p><strong>Consultations:</strong> {astrologer.consultations}</p>
        <p><strong>Location:</strong> {astrologer.location}</p>
        <p><strong>Experience:</strong> {astrologer.experience} years</p>
        <p><strong>Email:</strong> {astrologer.email}</p>
        <p><strong>Phone:</strong> {astrologer.phone}</p>
        <p className="rating">
          ⭐ {astrologer.rating} ({astrologer.reviews} reviews)
        </p>

        <div className="profile-actions">
          <button className="edit-btn">Edit Profile</button>
          <button className="back-btn" onClick={() => window.history.back()}>
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default AstrologerProfile;
