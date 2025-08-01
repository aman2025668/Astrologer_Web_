import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaUser, FaStar, FaBook, FaUsers, FaFolder, FaComments,
  FaBox, FaChartLine, FaVideo, FaRupeeSign, FaQuoteRight, FaCog, FaHome
} from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = () => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <aside className="sidebar">
      <h2 className="logo">Vastu <br />Abhishek</h2>

      <ul className="sidebar-menu">
        <li>
          <NavLink to="/" className="sidebar-item" activeclassname="active">
            <FaHome className="icon" />
            Dashboard
          </NavLink>
        </li>

        {/* User Management toggle */}
        <li className="sidebar-item" onClick={() => setUserMenuOpen(!userMenuOpen)}>
          <FaUser className="icon" />
          User Management
          <span className="arrow">{userMenuOpen ? "▲" : "▼"}</span>
        </li>

        {userMenuOpen && (
          <ul className="sidebar-submenu">
            <li>
              <NavLink to="/astrologers" className="sidebar-subitem" activeclassname="active">
                <FaStar className="icon" /> Astrologer Management
              </NavLink>
            </li>
            <li>
              <NavLink to="/students" className="sidebar-subitem" activeclassname="active">
                <FaBook className="icon" /> Student Management
              </NavLink>
            </li>
            <li>
              <NavLink to="/customers" className="sidebar-subitem" activeclassname="active">
                <FaUsers className="icon" /> Customer Management
              </NavLink>
            </li>
          </ul>
        )}

        <li>
          <NavLink to="/courses" className="sidebar-item" activeclassname="active">
            <FaFolder className="icon" /> Course Management
          </NavLink>
        </li>

        <li>
          <NavLink to="/consultations" className="sidebar-item" activeclassname="active">
            <FaComments className="icon" /> Consultation Management
          </NavLink>
        </li>

        <li>
          <NavLink to="/products" className="sidebar-item" activeclassname="active">
            <FaBox className="icon" /> Product & Inventory
          </NavLink>
        </li>

        <li>
          <NavLink to="/kundali" className="sidebar-item" activeclassname="active">
            <FaChartLine className="icon" /> Kundali & Numerology
          </NavLink>
        </li>

        <li>
          <NavLink to="/livestream" className="sidebar-item" activeclassname="active">
            <FaVideo className="icon" /> Live Stream & Event
          </NavLink>
        </li>

        <li>
          <NavLink to="/finance" className="sidebar-item" activeclassname="active">
            <FaRupeeSign className="icon" /> Financial Management
          </NavLink>
        </li>

        <li>
          <NavLink to="/reviews" className="sidebar-item" activeclassname="active">
            <FaQuoteRight className="icon" /> Testimonials & Reviews
          </NavLink>
        </li>

        <li>
          <NavLink to="/settings" className="sidebar-item" activeclassname="active">
            <FaCog className="icon" /> Settings & User Roles
          </NavLink>
        </li>
        <li>
          <NavLink to="/astrologers"
                  className={({ isActive }) => isActive ? "sidebar-subitem active" : "sidebar-subitem"}
                >
                  <FaStar className="icon" /> Astrologer Management
                </NavLink>


        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
