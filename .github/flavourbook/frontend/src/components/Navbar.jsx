import React, { useContext, useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import "./styles/Navbar.css";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { islogin, setIslogin } = useContext(AuthContext);
  const navigate = useNavigate(); // Initialize useNavigate hook
  
  // Check if the user is logged in. If not, redirect to the home page ('/')
  // Dependency array includes islogin and navigate

  return (
    <>
      <header className="fb-navbar-header">
        <div className="fb-navbar-title">flavourbook.in</div>
        <button
          className="fb-navbar-menu-btn"
          onClick={() => setSidebarOpen(true)}
        >
          ☰
        </button>
      </header>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
};

export default Navbar;