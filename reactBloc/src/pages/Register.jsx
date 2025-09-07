import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", username: "", phone: "", password: "" });
  const [otp, setOtp] = useState("");
  const [otpStep, setOtpStep] = useState(false);
  const [serverOtp, setServerOtp] = useState("");
  const navigate = useNavigate(); // hook pour redirection
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      alert(`Votre code OTP est : ${res.data.otp}`);
      setServerOtp(res.data.otp);
      setOtpStep(true);
    } catch (err) {
      if (err.response && err.response.data.errors) {
        alert(JSON.stringify(err.response.data.errors));
      } else {
        alert("Erreur serveur");
      }
    }
  };
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/verify-otp", {
        phone: form.phone,
        otp
      });
      alert(res.data.message + "\nToken : " + res.data.token);
      
      // Redirection vers login après validation OTP
      navigate("/login");
    } catch (err) {
      if (err.response) {
        alert(err.response.data.message);
      }
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img
            src="/blocperso.png" 
            alt="Logo"
            height="60"
            className="me-2"
          />
          
        </Link>

        {/* Titre */}
        <h2>Informations personnelles</h2>

        {/* Paragraphe */}
        {!otpStep && <p>Remplissez les informations ci-dessous pour créer votre compte</p>}

        {!otpStep && (
          <form onSubmit={handleRegister} className="register-form">
            <label>Nom</label>
            <input 
              placeholder="Nom" 
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} 
              required
            />

            <label>Nom d'utilisateur</label>
            <input 
              placeholder="Username" 
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })} 
              required
            />

            <label>Téléphone</label>
            <input 
              placeholder="Téléphone" 
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} 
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

            <button type="submit">S'inscrire</button>

            {!otpStep && (
              <p className="text-center text-gray-500 text-sm mt-4">
                Déjà un compte ?{" "}
                <Link to="/login" className="text-blue-600 font-medium hover:underline">
                  Se connecter
                </Link>
              </p>
            )}
          </form>
        )}

        {otpStep && (
          <form onSubmit={handleVerifyOtp} className="register-form">
            <label>Entrez votre code OTP</label>
            <input
              placeholder="Code OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <button type="submit">Valider OTP</button>
          </form>
        )}
      </div>
    </div>
  );
}
