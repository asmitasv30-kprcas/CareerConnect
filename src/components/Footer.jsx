import "../styles/Footer.css";
function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">
          <div className="footer-brand">

  <img
    src="/logo.png"
    alt="CareerConnect"
    className="footer-logo"
  />

  <h2>CareerConnect</h2>

</div>

          <p>
           CareerConnect is a modern job portal designed
    to bridge the gap between talented professionals
    and leading employers. Our platform helps job
    seekers discover opportunities, build successful
    careers, and connect with top organizations
    across various industries. We aim to simplify
    the recruitment process and empower individuals
    to achieve their professional goals.
          </p>
        </div>
        <div className="footer-section" id="about"></div>

        <div className="footer-section">
          <h3>Quick Links</h3>
      

          <ul>
          <li><a href="/">Home</a></li>
<li><a href="/">Jobs</a></li>
<li><a href="/saved">Saved Jobs</a></li>
<li><a href="#about">About Us</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>

          <p>📧 support@careerconnect.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Chennai, Tamil Nadu, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 CareerConnect. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;