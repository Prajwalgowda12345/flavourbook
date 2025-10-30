import React from "react";
import { Link } from "react-router-dom";
import "./styles/Sidebar.css";

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <div className={`fb-sidebar-overlay ${isOpen ? "show" : ""}`}>
      <aside className="fb-sidebar-panel">
        <button className="fb-sidebar-close-btn" onClick={onClose}>
          ✕
        </button>
        <nav className="fb-sidebar-nav">
          <ul>
            <li><Link to="/home" onClick={onClose}>Home</Link></li>
            <li><Link to="/about" onClick={onClose}>About</Link></li>
            <li><Link to="/upload" onClick={onClose}>Upload</Link></li>
            <li><Link to="/profile" onClick={onClose}>Profile</Link></li>
            <li><Link to="/admin" onClick={onClose}>Admin Login</Link></li>
          </ul>
        </nav>
      </aside>
    </div>
  );
};

export default Sidebar;