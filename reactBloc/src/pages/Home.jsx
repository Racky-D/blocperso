import React from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <main className="flex-fill pt-5 mt-4">


        <section className="py-5 bg-white">
          <div className="container">
            <div className="row align-items-center">
              {/* Colonne gauche */}
              <div className="col-md-6 text-center text-md-start mb-4 mb-md-0 jumbo-left">
                <h1 className="display-4 fw-bold mb-3">Votre blog personnel moderne</h1>
                <p className="lead text-muted mb-4">
                  Créez, partagez et connectez-vous avec vos amis grâce à une plateforme de blog élégante et sécurisée.
                </p>
                <div className="d-flex gap-3 justify-content-center justify-content-md-start">
                <a
                  href="/register"
                  className="btn btn-primary btn-lg d-flex align-items-center justify-content-center gap-2"
                  style={{ width: "250px" }}
                >
                  Commencer
                  <i className="bi bi-arrow-right"></i>
                </a>
                  <a href="/login" className="btn btn-outline-primary btn-lg px-4">
                    Connexion
                  </a>
                </div>
              </div>

              {/* Colonne droite */}
              <div className="col-md-6 text-center jumbo-right">
                <img
                  src="/hero.jpg"
                  alt="Illustration blog"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </section>



        {/* Section Offres */}
<section className="py-5 bg-light">
  <div className="container">
    <h2 className="text-center mb-3">Fonctionnalités principales</h2>
    <p className="text-center mb-5">Tout ce dont vous avez besoin pour créer et gérer votre blog personnel</p>

    <div className="row g-4">
      {[
        { icon: "bi bi-pencil-fill", title: "Création d'articles", text: "Rédigez et publiez vos articles avec un éditeur moderne et intuitif."},
        { icon: "bi bi-people", title: "Réseau d'amis", text: "Connectez-vous avec vos amis et partagez vos contenus dans un cercle privé." },
        { icon: "bi bi-shield-lock", title: "Confidentialité", text: "Contrôlez qui peut voir vos articles avec des options de confidentialité avancées." },
        { icon: "bi bi-lightning-fill", title: "Publication programmée", text: "Planifiez vos publications pour les publier au moment optimal." }
      ].map((item, idx) => (
        <div className="col-md-6 col-lg-3" key={idx}>
          <div className="card h-100 custom-card p-4 d-flex flex-column align-items-start">
            <div className="icon mb-3 d-flex align-items-center justify-content-center">
              <i className={`bi ${item.icon} text-white fs-3`}></i>
            </div>
            <h5 className="mt-0">{item.title}</h5>
            <p>{item.text}</p>
          </div>
        </div>
      ))}
    </div>
  </div>

  <style >{`
    .custom-card {
      border: 2px solid #a8d0ff; /* bord bleu clair */
      border-radius: 15px;
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .custom-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0, 123, 255, 0.3);
    }

    .icon {
      width: 10px;
      aspect-ratio: 1 / 1;
      min-width: 40px;
      background-color: #0d6efd; /* bleu bootstrap */
      border-radius: 12%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .icon i {
      font-size: 1.2rem;
    }
  `}</style>
</section>




        {/* Section Perspectives */}
<section
  className="py-5"
  style={{ backgroundColor: "#0d6efd" }}
>
  <div className="container d-flex flex-column align-items-center justify-content-center">
    {/* Espace avant le titre */}
    <div style={{ height: "30px" }}></div>

    <h2 className="h2 fw-semibold mb-3 text-white">Prêt à commencer votre blog ?</h2>
    
    <p className="text-white mb-4 text-center" style={{ maxWidth: "600px" }}>
      Rejoignez des milliers d'utilisateurs qui partagent déjà leurs passions et créent des communautés authentiques.
    </p>

    <a
      href="/register"
      className="btn btn-white btn-lg d-flex align-items-center justify-content-center gap-2 custom-btn"
      style={{
        width: "250px",
        padding: "12px 20px",
        backgroundColor: "#ffffff",
        color: "#0d6efd",
        fontWeight: "600",
        borderRadius: "8px",
        textDecoration: "none"
      }}
    >
      Créer mon compte
      <i className="bi bi-arrow-right"></i>
    </a>

    {/* Espace après le bouton */}
    <div style={{ height: "30px" }}></div>
  </div>

  <style >{`
    .custom-btn {
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .custom-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
      color: #0d6efd;
    }
    .custom-btn i {
      color: #0d6efd;
    }
  `}</style>
</section>



      </main>

    </div>
  );
}
