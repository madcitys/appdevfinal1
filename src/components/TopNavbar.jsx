import React, { useState, useEffect, useRef } from "react";
import logo from "../assets/logo.png";
import "./TopNavbar.css";

function TopNavbar({
  onViewCart,
  selectedMainTab,
  setSelectedMainTab,
  cart,
  minimal = false,
}) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [showDropdown, setShowDropdown] = useState(false);

  const dropdownRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);

    // click outside to close dropdown
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");
    window.location.href = "/login";
  };

  return (
    <nav className="top-navbar">
      {!minimal && (
        <div className="top-navbar-links">
          <a
            href="#"
            onClick={() => setSelectedMainTab("home")}
            className={`top-navbar-link ${
              selectedMainTab === "home" ? "active" : ""
            }`}
          >
            Home
          </a>

          <a
            href="#"
            onClick={() => setSelectedMainTab("about")}
            className={`top-navbar-link ${
              selectedMainTab === "about" ? "active" : ""
            }`}
          >
            About Us
          </a>

          <a
            href="#"
            onClick={() => setSelectedMainTab("contact")}
            className={`top-navbar-link ${
              selectedMainTab === "contact" ? "active" : ""
            }`}
          >
            Contact
          </a>
        </div>
      )}

      <div className="top-navbar-logo">
        <img src={logo} alt="Logo" className="logo-img" />
        <span className="logo-text">PackEdge Supplies</span>
      </div>

      {!minimal && (
        <div className="top-navbar-cart">
          <button onClick={onViewCart} className="cart-button">
            View Cart
            {cart?.length > 0 && <span className="cart-indicator" />}
          </button>

          {/* ACCOUNT DROPDOWN */}
          <div className="account-dropdown-container" ref={dropdownRef}>
            <button
              className="cart-button"
              onClick={() => {
                if (!user) {
                  window.location.href = "/login";
                } else {
                  setShowDropdown((prev) => !prev);
                }
              }}
            >
              {user ? user.name || "Account" : "Account"}
            </button>

            {showDropdown && user && (
              <div className="account-dropdown">
                <button
                  className="dropdown-item"
                  onClick={() => (window.location.href = "/order")}
                >
                  My Orders
                </button>

                <button className="dropdown-item logout" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default TopNavbar;
