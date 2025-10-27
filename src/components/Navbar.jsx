import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate("/login");
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const getDashboardLink = () => {
    if (!user) return null;
    if (user.role === "admin") {
      return <Link to="/admin/dashboard">Dashboard</Link>;
    }
    if (user.role === "barber") {
      return <Link to="/barber/dashboard">Dashboard</Link>;
    }
    return null;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="nav-left">
          <Link
            to="/"
            className="nav-logo"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            The Modern Barber
          </Link>
        </div>
        <div className="nav-menu">
          <Link to="/services">Services</Link>
          <Link to="/barbers">Barbers</Link>
          {getDashboardLink()}
          {user && user.role === "customer" && (
            <>
              <Link to="/appointments">My Appointments</Link>
              <Link to="/book-appointment">Book Now</Link>
            </>
          )}
        </div>
        <div className="nav-right">
          {user ? (
            <>
              <span className="nav-username">
                Hello, {user.username || user.email}
              </span>
              <button onClick={handleLogout} className="nav-button">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-button-outline">
                Login
              </Link>
              <Link to="/register" className="nav-button">
                Register
              </Link>
            </>
          )}
        </div>
        <div className="hamburger" onClick={toggleMobileMenu}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/services" onClick={toggleMobileMenu}>
            Services
          </Link>
          <Link to="/barbers" onClick={toggleMobileMenu}>
            Barbers
          </Link>
          {user && getDashboardLink()}
          {user && user.role === "customer" && (
            <>
              <Link to="/appointments" onClick={toggleMobileMenu}>
                My Appointments
              </Link>
              <Link to="/book-appointment" onClick={toggleMobileMenu}>
                Book Now
              </Link>
            </>
          )}
          <hr />
          {user ? (
            <button onClick={handleLogout} className="nav-button">
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="nav-button-outline"
                onClick={toggleMobileMenu}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="nav-button"
                onClick={toggleMobileMenu}
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
