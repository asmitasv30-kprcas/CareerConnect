import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">

      {/* Logo Section */}
      <div className="logo-section">

        <img
          src="/logo.png"
          alt="CareerConnect Logo"
          className="navbar-logo"
        />

        <div className="logo-text">
          <h2>CareerConnect</h2>
          <p>Connecting Talent with Opportunity</p>
        </div>

      </div>

      {/* Navigation Links */}
      <div className="nav-links">

        <Link to="/">Home</Link>

        <a href="#jobs">Jobs</a>

        <a href="#about">About</a>

        <Link to="/saved">Saved Jobs</Link>
        <Link to="/login">Login</Link>

<Link to="/register">Register</Link>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;