import React, { useEffect, useState } from "react";
import API from "../api/api";
import axios from "axios";
import FriendsList from "../components/FriendsList";

export default function Friends() {
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [friends, setFriends] = useState([]);
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const userId = parseInt(localStorage.getItem("user_id"));

  // Charger données
  const fetchAll = async () => {
    try {
      const resUsers = await API.get("/users");
      setUsers(resUsers.data);

      const resRequests = await API.get("/friends/requests");
      setRequests(resRequests.data);

      const resFriends = await API.get("/friends");
      setFriends(resFriends.data);
    } catch (err) {
      console.error("Erreur fetch friends:", err);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  // Envoyer demande avec alertes adaptées
  const sendRequest = async (friendId) => {
    try {
      const res = await axios.post(
        `http://127.0.0.1:8000/api/friends/send/${friendId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      alert("✅ Demande envoyée !");
      fetchAll();
    } catch (err) {
      if (err.response && err.response.data?.message) {
        alert(`⚠️ ${err.response.data.message}`); // déjà ami ou demande existante
      } else {
        console.error("Erreur envoi demande:", err);
      }
    }
  };

  // Répondre demande
  const respondRequest = async (id, status) => {
    try {
      await API.post(`/friends/respond/${id}`, { status });
      fetchAll();
    } catch (err) {
      console.error("Erreur réponse demande:", err);
    }
  };

  // Recherche live avec suggestions
  const handleSearch = async (query) => {
    setSearch(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    try {
      const res = await API.get(`/users/search/${query}`);
      setSearchResults(res.data);
    } catch (err) {
      console.error("Erreur recherche:", err);
    }
  };

  return (
    <div className="page-content">
 <div className="container py-5" style={{ paddingTop: "300px" }}>
      <h1 className="mb-4 text-center">👥 Gestion des amis</h1>

      {/* Recherche */}
      <div className="card p-4 shadow-sm mb-4">
        <h4>🔎 Rechercher des amis</h4>
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Nom d’utilisateur..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)} // recherche live
          />
        </div>

        {/* Suggestions */}
        {searchResults.length > 0 && (
          <ul className="list-group mt-3">
            {searchResults.map((u) => (
              <li
                key={u.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {u.username || u.name}
                <button
                  className="btn btn-sm btn-success"
                  onClick={() => sendRequest(u.id)}
                >
                  Ajouter
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Demandes reçues */}
      <div className="card p-4 shadow-sm mb-4">
        <h4>📩 Demandes reçues</h4>
        {requests.length === 0 ? (
          <p className="text-muted">Aucune demande en attente</p>
        ) : (
          <ul className="list-group">
            {requests.map((r) => (
              <li
                key={r.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {r.requester?.username || r.requester?.name}
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-success"
                    onClick={() => respondRequest(r.id, "accepted")}
                  >
                    Accepter
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => respondRequest(r.id, "declined")}
                  >
                    Refuser
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Liste amis */}
      <FriendsList />
    </div>
    </div>
  );
}
