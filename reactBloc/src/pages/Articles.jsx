import React, { useEffect, useState } from "react";
import API from "../api/api";
import { PencilSquare, Trash, ChatDots } from "react-bootstrap-icons";
import CommentSection from "../components/CommentSection";

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [form, setForm] = useState({
    title: "",
    content: "",
    isPublic: false,
    allowComments: true,
    scheduledAt: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newComments, setNewComments] = useState({});
  const [openComments, setOpenComments] = useState({});
  const [friendsIds, setFriendsIds] = useState([]);
  const [userId, setUserId] = useState(null);

  // Charger articles + amis
  const fetchArticles = async () => {
    try {
      const resArticles = await API.get("/articles");
      setArticles(Array.isArray(resArticles.data) ? resArticles.data : []);

      const resFriends = await API.get("/friends");
      const currentUser = JSON.parse(localStorage.getItem("user"));
      setUserId(currentUser?.id);

      const ids = resFriends.data.map((f) =>
        f.requester_id === currentUser?.id ? f.addressee.id : f.requester.id
      );
      setFriendsIds(ids);
    } catch (err) {
      console.error("Erreur fetch articles :", err);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  // Créer ou modifier
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const payload = {
      title: form.title,
      content: form.content,
      is_public: form.isPublic,
      allow_comments: form.allowComments,
      scheduled_at: form.scheduledAt || null,
    };

    if (editingId) {
      const res = await API.put(`/articles/${editingId}`, payload);
      // remplacer l'article modifié dans la liste
      setArticles((prev) =>
        prev.map((a) => (a.id === editingId ? res.data : a))
      );
    } else {
      const res = await API.post("/articles", payload);
      // ajouter directement le nouvel article en tête de liste
      setArticles((prev) => [res.data, ...prev]);
    }

    setForm({ title: "", content: "", isPublic: false, allowComments: true, scheduledAt: "" });
    setEditingId(null);
    setShowForm(false);
  } catch (err) {
    console.error("Erreur création/modification :", err);
  }
};

  // Suppression
  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet article ?")) return;
    await API.delete(`/articles/${id}`);
    fetchArticles();
  };

  // Modification
  const handleEdit = (article) => {
    setForm({
      title: article.title,
      content: article.content,
      isPublic: article.is_public,
      allowComments: article.allow_comments,
      scheduledAt: article.scheduled_at || "",
    });
    setEditingId(article.id);
    setShowForm(true);
  };

  // Ajout commentaire
  const addComment = async (articleId) => {
    if (!newComments[articleId]) return;
    await API.post(`/articles/${articleId}/comments`, { content: newComments[articleId] });
    setNewComments({ ...newComments, [articleId]: "" });
    fetchArticles();
  };

  // Suppr commentaire
  const deleteComment = async (articleId, commentId) => {
    if (!window.confirm("Supprimer ce commentaire ?")) return;
    await API.delete(`/articles/${articleId}/comments/${commentId}`);
    fetchArticles();
  };

  return (
     <div className="page-content">
    <div className="container py-5 ">
      {/* Bouton ajouter article */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Mes Articles</h2>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Fermer" : "Ajouter un article"}
        </button>
      </div>

      {/* Formulaire */}
      {showForm && (
        <form className="card p-4 mb-4 shadow" onSubmit={handleSubmit}>
          <input
            className="form-control mb-2"
            placeholder="Titre"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <textarea
            className="form-control mb-2"
            placeholder="Contenu"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            required
          />
          <div className="form-check">
            <input
              type="checkbox"
              className="form-check-input"
              checked={form.isPublic}
              onChange={(e) => setForm({ ...form, isPublic: e.target.checked })}
            />
            <label className="form-check-label">Public</label>
          </div>
          <div className="form-check mb-2">
            <input
              type="checkbox"
              className="form-check-input"
              checked={form.allowComments}
              onChange={(e) => setForm({ ...form, allowComments: e.target.checked })}
            />
            <label className="form-check-label">Autoriser commentaires</label>
          </div>
          <label className="form-label">Date de publication programmée :</label>
          <input
            type="datetime-local"
            className="form-control mb-3"
            value={form.scheduledAt}
            onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
          />
          <button className="btn btn-success" type="submit">
            {editingId ? "Mettre à jour" : "Créer"}
          </button>
        </form>
      )}

      {/* Liste */}
      <div className="row">
{articles
  .filter((article) => article.user_id === userId) // uniquement mes articles
  .map((article) => (
    <div className="col-md-6 mb-4" key={article.id}>
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <h5 className="card-title">{article.title}</h5>
          <p className="card-text">{article.content}</p>
          <small className="text-muted">Auteur : Moi</small>

          {/* Actions */}
          <div className="mt-3 d-flex gap-2">
            {/* Modifier / Supprimer */}
            <button className="btn btn-sm" onClick={() => handleEdit(article)}>
              <PencilSquare className="text-primary" />
            </button>
            <button className="btn btn-sm" onClick={() => handleDelete(article.id)}>
              <Trash className="text-danger" />
            </button>

            {/* Commentaires */}
            <button
              className="btn btn-sm btn-link text-primary"
              onClick={() =>
                setOpenComments({ ...openComments, [article.id]: !openComments[article.id] })
              }
            >
              <ChatDots />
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
    </div>
))}

      </div>
    </div>
    </div>
  );
}
