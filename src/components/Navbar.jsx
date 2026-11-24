
import { useState } from "react";
import { DemoButton } from "./DemoButton";
import "./Navbar.css";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <header className="navbar-fluid">
      <a href="#" className="logo">
        <img src="/vertical_wrench_mechanic_logo.png" alt="MEKANIC Logo" className="logo"/></a>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <a href="#product" className="product-link">Product</a>
        <a href="#features">Features</a>
        <a href="#shop-types">Shop Types</a>
        <a href="#pricing">Pricing</a>
        <a href="#resources">Resources</a>
      </nav>

      <div className="nav-actions">
        <a href="tel:8003602886" className="phone">
          <i className="fa-solid fa-phone"></i> (800) 360-AUTO
        </a>

        <a href="#signin" className="sign-in">Sign In</a>

        <DemoButton onClick={() => alert("Demo clicked!")} />

        <button className="profile-btn">
          <i className="fa-solid fa-user"></i>
        </button>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>
    </header>
  );
}
