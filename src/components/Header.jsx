import React from "react";
import { Link } from "react-router-dom";



const Header = () => (
  <header className="header">
    <nav className="navbar">
      <div className="nav-brand">
        <h1>ItroAI</h1>
      </div>
      <ul className="nav-menu">
        <li><a href="#features">Features</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact Us</a></li>
      </ul>
      <div className="nav-buttons">
      <Link to="/login" className="btn-login">Login</Link>
      <Link to="/create" className="btn-signup">Create</Link>
      </div>
    </nav>
  </header>
);

export default Header;
