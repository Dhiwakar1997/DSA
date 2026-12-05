import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const links = [
  { label: "work", to: "/#work" },
  { label: "projects", to: "/#projects" },
  { label: "journey", to: "/#journey" },
  { label: "skills", to: "/#skills" },
  { label: "achievements", to: "/achievements" },
  { label: "certificates", to: "/certificates" },
  { label: "about", to: "/about" },
  { label: "contact", to: "/#contact" },
];

const Navbar: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          dhiwakar.nagarajan
        </Link>
        <ul className="nav-menu">
          {links.map((link) => (
            <li key={link.label}>
              <Link
                to={link.to}
                className={`nav-link ${pathname === link.to ? "active" : ""}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
