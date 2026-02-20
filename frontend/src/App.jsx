import { useState } from "react";
import "./index.css";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // future login support

  return (
    <>
      <nav className="navbar">

        {/* Logo */}
        <div className="logo" onClick={() => window.location.reload()}>
          MilletMart
        </div>

        {/* Main Links */}
        <ul className="nav-menu">
          <li>Home</li>
          <li>Products</li>

          {/* Categories Dropdown */}
          <li
            className="dropdown"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            Categories ▾
            {showDropdown && (
              <ul className="dropdown-menu">
                <li>Millet</li>
                <li>Flour</li>
                <li>Snacks</li>
                <li>Cookies</li>
              </ul>
            )}
          </li>
        </ul>

        {/* Search */}
        <input className="search" placeholder="Search products..." />

        {/* Login/Profile */}
        <div className="auth">
          {isLoggedIn ? (
            <span className="profile">Profile</span>
          ) : (
            <button>Login / Signup</button>
          )}
        </div>

        {/* 3 Dot Menu */}
        <div className="menu-icon" onClick={() => setIsSidebarOpen(true)}>
          ⋮
        </div>
      </nav>

      {/* Sidebar */}
      {isSidebarOpen && (
        <div className="sidebar">
          <div className="close" onClick={() => setIsSidebarOpen(false)}>
            ✕
          </div>

          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Categories</li>
            <li>About Us</li>
            <li>Contact</li>

            {!isLoggedIn && <li>Login / Signup</li>}
            {isLoggedIn && <li>Logout</li>}
          </ul>
        </div>
      )}
    </>
  );
}

export default App;