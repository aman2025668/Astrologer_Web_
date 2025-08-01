// src/pages/AstrologerList.jsx
import React, { useState } from "react";
import AstrologerCard from "../components/AstrologerCard";
import Layout from "../components/Layout";  // ✅ Make sure this is imported
import "./AstrologerList.css";

const AstrologerList = () => {
  const [tab, setTab] = useState("all");
  const [showModal, setShowModal] = useState(false);

  const dummyAstrologers = Array(8).fill({
    id: "AST01248",
    name: "Ritwik Sharma",
    languages: ["Hindi", "English"],
    consultations: 520,
    location: "Mumbai, IN",
    experience: 5,
    rating: 4.9,
    reviews: 1030,
  });

  const handleTabChange = (value) => setTab(value);
  const handleModalOpen = () => setShowModal(true);
  const handleModalClose = () => setShowModal(false);

  return (
    <Layout> {/* ✅ Wrap your entire content inside Layout */}
      <div className="astrologer-list-container">
        <div className="header-row">
          <h2>Astrologer Management</h2>
          <button className="add-btn" onClick={handleModalOpen}>
            + Add Astrologer
          </button>
        </div>

        <div className="tab-buttons">
          <button className={tab === "all" ? "active" : ""} onClick={() => handleTabChange("all")}>All Astrologers</button>
          <button className={tab === "approval" ? "active" : ""} onClick={() => handleTabChange("approval")}>Approval Requests</button>
          <button className={tab === "monitor" ? "active" : ""} onClick={() => handleTabChange("monitor")}>Live Status Monitor</button>
          <button className={tab === "earnings" ? "active" : ""} onClick={() => handleTabChange("earnings")}>Payment & Earnings</button>
        </div>

        <div className="card-grid">
          {dummyAstrologers.map((astro, index) => (
            <AstrologerCard key={index} astrologer={astro} />
          ))}
        </div>

        <div className="load-more">
          <button>Load More</button>
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={handleModalClose}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <h3>Add New Astrologer</h3>
              <form>
                <input type="text" placeholder="Full Name" />
                <input type="text" placeholder="Languages (comma separated)" />
                <input type="number" placeholder="Experience (in years)" />
                <input type="email" placeholder="Email" />
                <input type="tel" placeholder="Phone Number" />
                <button type="submit">Add Astrologer</button>
              </form>
              <button className="close-btn" onClick={handleModalClose}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AstrologerList;
