// src/components/Topbar.jsx
import React from "react";
import "./Topbar.css";
import { FaSearch, FaBell } from "react-icons/fa";

const Topbar = () => {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <div className="topbar-title">Good Morning</div>
        <div className="topbar-name">Varun Bhat</div>
      </div>

      <div className="topbar-right">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search key words.." />
        </div>
        <FaBell className="topbar-icon" />
      </div>
    </div>
  );
};

export default Topbar;
