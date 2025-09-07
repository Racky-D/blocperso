// components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";


export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer container">
        {/* Logo + description */}
        <div className="footer-logo">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img
              src="/blocperso.png"
              alt="Logo"
              height="50"
              className="me-2"
            />
            <span className="fw-bold fs-4 text-dark">BlocPerso</span>
          </Link>
          <p>
            Votre plateforme de blog personnel pour partager vos idées,
            connecter avec vos amis et créer une communauté autour de vos
            passions.
          </p>
        </div>

        {/* Liens rapides */}
        <div className="lien">
          <h5>Lien rapide</h5>
          <a href="#" className="lien-rapide">À propos</a>
          <a href="#" className="lien-rapide">Aide</a>
          <a href="#" className="lien-rapide">Confidentialité</a>
          <a href="#" className="lien-rapide">Conditions</a>
        </div>

        {/* Contact (icônes sous le titre) */}
        <div className="contact">
          <h5>Contact</h5>
          <div className="icons">
            <a href="mailto:contact@blocperso.com" className="icon">
              <i className="bi bi-envelope-fill"></i>
            </a>
            <a href="https://twitter.com" target="_blank" className="icon">
              <i className="bi bi-twitter"></i>
            </a>
            <a href="https://instagram.com" target="_blank" className="icon">
              <i className="bi bi-instagram"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bas du footer */}
      <div className="copy">
        &copy; {new Date().getFullYear()} Bloc Personnel. Tous droits réservés.
      </div>
    </footer>
  );
}
