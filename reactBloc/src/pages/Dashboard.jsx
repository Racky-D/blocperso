import { useEffect, useState } from "react";
import API from "../api/api";
import { ChatDots } from "react-bootstrap-icons";
import CommentSection from "../components/CommentSection";

export default function Dashboard() {
  const [stats, setStats] = useState({
    friendsCount: 0,
    myArticlesCount: 0,
    totalArticlesCount: 0,
    totalComments: 0,
    recentArticles: [],
    friendsArticles: []
  });

  const [openComments, setOpenComments] = useState({});
  const [userId, setUserId] = useState(null);
   const [username, setUsername] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const friends = await API.get("/friends");
        const myArticles = await API.get("/articles/my");
        const allArticles = await API.get("/articles");
        const friendsArticles = await API.get("/articles/friends");
        const comments = await API.get("/comments");

        const currentUser = JSON.parse(localStorage.getItem("user"));
        setUserId(currentUser?.id);
        setUsername(currentUser?.name || "Utilisateur");

        // filtrer les articles d’amis => uniquement publics et non bloqués
        const filteredFriendsArticles = friendsArticles.data.filter(
          (a) => a.is_public && !a.is_blocked
        );

        setStats({
          friendsCount: friends.data.length,
          myArticlesCount: myArticles.data.length,
          totalArticlesCount: allArticles.data.length,
          totalComments: comments.data.length,
          recentArticles: myArticles.data,
          friendsArticles: filteredFriendsArticles
        });
      } catch (err) {
        console.error("Erreur fetch Dashboard :", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="dashboard-container container">
      <h1>Tableau de bord</h1>
      <p>Bienvenue sur votre espace personnel,<strong>{username}</strong> 🎉</p>

      {/* Statistiques */}
      <div className="row g-3 mb-5">
        <div className="col-12 col-md-3">
          <div className="stats-card">
            <div className="card-header">
              <h5>Amis</h5>
              <i className="bi bi-people-fill"></i>
            </div>
            <p className="card-number">{stats.friendsCount}</p>
          </div>
        </div>
        <div className="col-12 col-md-3">
          <div className="stats-card">
            <div className="card-header">
              <h5>Mes articles</h5>
              <i className="bi bi-file-earmark-text-fill"></i>
            </div>
            <p className="card-number">{stats.myArticlesCount}</p>
          </div>
        </div>
        <div className="col-12 col-md-3">
          <div className="stats-card">
            <div className="card-header">
              <h5>Total articles</h5>
              <i className="bi bi-journal-richtext"></i>
            </div>
            <p className="card-number">{stats.totalArticlesCount}</p>
          </div>
        </div>
        <div className="col-12 col-md-3">
          <div className="stats-card">
            <div className="card-header">
              <h5>Commentaires</h5>
              <i className="bi bi-chat-dots-fill"></i>
            </div>
            <p className="card-number">{stats.totalComments}</p>
          </div>
        </div>
      </div>

      {/* Mes articles */}
      <div className="row">
        <div className="col-md-6">
          <h3 className="mb-3">Mes articles</h3>
          {stats.recentArticles.map(article => (
            <div className="card shadow-sm mb-4" key={article.id}>
              <div className="card-body">
                <h5>{article.title}</h5>
                <p>{article.content}</p>
                <small className="text-muted">Auteur : Moi</small>

                <div className="mt-3">
                  <button
                    className="btn btn-sm btn-link text-primary"
                    onClick={() =>
                      setOpenComments({
                        ...openComments,
                        [article.id]: !openComments[article.id],
                      })
                    }
                  >
                    <ChatDots size={18} />
                  </button>
                </div>

                {openComments[article.id] && (
                  <CommentSection
                    articleId={article.id}
                    isOwner={true}
                    allowComments={article.allow_comments}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Articles amis */}
        <div className="col-md-6">
          <h3 className="mb-3">Articles de mes amis</h3>
          {stats.friendsArticles.map(article => (
            <div className="card shadow-sm mb-4" key={article.id}>
              <div className="card-body">
                <h5>{article.title}</h5>
                <p>{article.content}</p>
                <small className="text-muted">Auteur : {article.user?.username || "Ami"}</small>

                <div className="mt-3">
                  <button
                    className="btn btn-sm btn-link text-primary"
                    onClick={() =>
                      setOpenComments({
                        ...openComments,
                        [article.id]: !openComments[article.id],
                      })
                    }
                  >
                    <ChatDots size={18} />
                  </button>
                </div>

                {openComments[article.id] && (
                  <CommentSection
                    articleId={article.id}
                    isOwner={false}
                    allowComments={article.allow_comments}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
