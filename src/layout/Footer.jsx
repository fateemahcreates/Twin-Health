import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">

          <div className="footer-logo">
            <span className="logo-dot"></span>
            Twin Health
          </div>

          <p>
            AI-powered cycle intelligence helping
            women understand their bodies through
            personalized health insights.
          </p>

          <div className="social-links">
            <a href="/">Instagram</a>
            <a href="/">LinkedIn</a>
            <a href="/">Twitter</a>
          </div>

        </div>

        <div className="footer-links">

          <div>
            <h4>Product</h4>

            <a href="/">Cycle Intelligence</a>
            <a href="/">Twin AI</a>
            <a href="/">Dashboard</a>
            <a href="/">Insights</a>
          </div>

          <div>
            <h4>Company</h4>

            <a href="/">About</a>
            <a href="/">Privacy</a>
            <a href="/">Terms</a>
            <a href="/">Contact</a>
          </div>

          <div>
            <h4>Resources</h4>

            <a href="/">Blog</a>
            <a href="/">Help Center</a>
            <a href="/">FAQ</a>
            <a href="/">Research</a>
          </div>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Twin Health. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;