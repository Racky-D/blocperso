import { useEffect, useState } from "react";
import API from "../api/api";

export default function CommentSection({ articleId, isOwner, allowComments }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const userId = JSON.parse(localStorage.getItem("user"))?.id;

  // Récupérer les commentaires
  const fetchComments = async () => {
    try {
      const res = await API.get(`/articles/${articleId}/comments`);
      setComments(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Erreur fetch commentaires :", err);
      setComments([]);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [articleId]);

  // Ajouter un commentaire
  const addComment = async () => {
    if (!allowComments) {
      alert("L'utilisateur ne permet pas de commentaire sur cet article.");
      return;
    }
    if (!newComment.trim()) return;

    try {
      const res = await API.post(`/articles/${articleId}/comments`, { content: newComment });
      setComments((prev) => [...prev, res.data]); // Ajouter immédiatement
      setNewComment("");
    } catch (err) {
      console.error("Erreur ajout commentaire :", err);
      alert(err.response?.data?.message || "Erreur ajout commentaire");
    }
  };

  // Supprimer un commentaire
  const deleteComment = async (commentId) => {
    if (!window.confirm("Supprimer ce commentaire ?")) return;
    try {
      await API.delete(`/articles/${articleId}/comments/${commentId}`);
      setComments((prev) => prev.filter((c) => c.id !== commentId)); // Retirer immédiatement
    } catch (err) {
      console.error("Erreur suppression commentaire :", err);
      alert(err.response?.data?.message || "Erreur suppression commentaire");
    }
  };

  return (
    <div className="mt-2">
      {/* Liste des commentaires */}
      <ul className="list-group mb-2">
        {comments.map((c) => (
          <li
            className="list-group-item d-flex justify-content-between align-items-center"
            key={c.id}
          >
            <span>
              <strong>{c.user?.username || "Anonyme"}:</strong> {c.content}
            </span>
            {(c.user_id === userId || isOwner) && (
              <button
                className="btn btn-sm btn-danger"
                onClick={() => deleteComment(c.id)}
              >
                🗑️
              </button>
            )}
          </li>
        ))}
      </ul>

      {/* Ajouter un commentaire */}
      {allowComments && (
        <div className="input-group mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Écrire un commentaire..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button className="btn btn-primary" onClick={addComment}>
            Envoyer
          </button>
        </div>
      )}

      {!allowComments && (
        <p className="text-muted">
          ⚠️ Les commentaires ne sont pas autorisés sur cet article.
        </p>
      )}
    </div>
  );
}
