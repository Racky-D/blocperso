import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


export default function Login() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form.username, form.password);
      navigate("/dashboard");
    } catch (err) {
      console.error("Erreur login:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Échec de connexion ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Logo */}
        <Link to="/">
          <img src="/blocperso.png" alt="Logo" className="login-logo" />
        </Link>

        {/* Titre */}
        <h2>Connexion</h2>

        <form onSubmit={handleSubmit} className="login-form">
          <label>Nom d'utilisateur</label>
          <input
            placeholder="Nom d'utilisateur"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
          />

          <label>Mot de passe</label>
          <input
            placeholder="Mot de passe"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <button type="submit">Se connecter</button>

          <p className="text-center text-gray-500 text-sm mt-4">
            Pas encore de compte ?{" "}
            <Link to="/register" className="text-blue-600 font-medium hover:underline">
              S'inscrire
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
