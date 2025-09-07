import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";  // ✅ importer useNavigate
import { AuthContext } from "../context/AuthContext";

export default function NavBar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();  // ✅ hook de navigation

  const handleLogout = () => {
    logout();          // Déconnexion (vider le contexte + localStorage)
    navigate("/");     // Redirection automatique vers l'accueil
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm fixed-top">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src="/blocperso.png"
            alt="Logo"
            height="60"
            className="me-2"
          />
        </Link>

        {/* Menu */}
        <div className="collapse navbar-collapse justify-content-end">
          <ul className="navbar-nav">
            {!user ? (
              <>
                <li className="nav-item">
                  <Link to="/register" className="nav-link inscription-link">
                    Inscription
                  </Link>
                </li>
                <li className="nav-item ms-2">
                  <Link to="/login" className="btn btn-primary text-white px-3">
                    Connexion
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/articles">Articles</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/friends">Amis</Link>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-danger ms-2" onClick={handleLogout}>
                    Déconnexion
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
