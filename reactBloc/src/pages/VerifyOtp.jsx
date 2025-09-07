import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api"; // Assure-toi que ton Axios est configuré ici

export default function VerifyOtp() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      const res = await API.post("/auth/verify-otp", { phone, otp });
      
      // Stocker le token si le backend en renvoie
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      // Redirection vers dashboard
      navigate("/dashboard");
    } catch (err) {
      if (err.response && err.response.status === 422) {
        // Validation errors de Laravel
        setErrors(err.response.data.errors);
      } else {
        console.error(err);
        alert("Une erreur est survenue, réessayez plus tard.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Vérification OTP</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label>Téléphone</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Entrez votre numéro"
          />
          {errors.phone && <p style={styles.error}>{errors.phone[0]}</p>}
        </div>

        <div style={styles.formGroup}>
          <label>Code OTP</label>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Entrez le code OTP"
          />
          {errors.otp && <p style={styles.error}>{errors.otp[0]}</p>}
        </div>

        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? "Vérification..." : "Valider OTP"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: "400px", margin: "50px auto", textAlign: "center" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  formGroup: { display: "flex", flexDirection: "column", textAlign: "left" },
  error: { color: "red", fontSize: "0.9em", marginTop: "5px" },
  submitBtn: {
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    background: "#007bff",
    color: "#fff",
    cursor: "pointer",
  },
};
