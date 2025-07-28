import React from "react";

const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      {/* Section 1 */}
      <div className="footer-section">
        <h3>VideoAI</h3>
        <p>Transform your ideas into stunning videos with the power of AI</p>
      </div>

      {/* Section 2 */}
      <div className="footer-section">
        <h4>Product</h4>
        <ul>
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#api">API</a></li>
          <li><a href="#integrations">Integrations</a></li>
        </ul>
      </div>

      {/* Section 3 */}
      <div className="footer-section">
        <h4>Company</h4>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#careers">Careers</a></li>
          <li><a href="#press">Press</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>

      {/* Section 4 */}
      <div className="footer-section">
        <h4>Resources</h4>
        <ul>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#help">Help Center</a></li>
          <li><a href="#community">Community</a></li>
          <li><a href="#tutorials">Tutorials</a></li>
        </ul>
      </div>
    </div>

    <div className="footer-bottom">
      <p>&copy; 2025 VideoAI. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
