import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-container">

        <a href="#home" className="navbar-logo">

          <span className="logo-dot"></span>

          <span>Twin Health</span>

        </a>

        <ul className="navbar-links">

          <li>
            <a href="#cycle-intelligence">
              Cycle Intelligence
            </a>
          </li>

          <li>
            <a href="#twin-intelligence">
              Twin AI
            </a>
          </li>

          <li>
            <a href="#dashboard-preview">
              Dashboard
            </a>
          </li>

          <li>
            <a href="#about">
              About
            </a>
          </li>

        </ul>

        <button className="navbar-btn">
          Start Free
        </button>

      </div>

    </nav>
  );
}

export default Navbar;