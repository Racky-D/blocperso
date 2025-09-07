import React, { useState } from "react";
import API from "../api/api";
import axios from "axios";

export default function SearchFriends() {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  // Lancer la recherche
const searchUsers = async (q) => {
  try {
    const res = await API.get(`/users/search/${q}`);
    setUsers(res.data);
  } catch (err) {
    console.error("Erreur recherche utilisateurs:", err);
  }
};

  // Envoyer demande d'ami
  const sendRequest = async (friendId) => {
    try {
      await axios.post(
        `http://127.0.0.1:8000/api/friends/send/${friendId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      alert("Demande envoyée !");
    } catch (err) {
      console.error("Erreur envoi demande:", err);
    }
  };

  return (
    <div>
      <h2>Rechercher des amis</h2>
<input
  type="text"
  placeholder="Rechercher un utilisateur"
  onChange={(e) => searchUsers(e.target.value)}
/>
      <button onClick={handleSearch}>Rechercher</button>

      <ul>
        {results.map((u) => (
          <li key={u.id}>
            {u.username || u.name}
            <button onClick={() => sendRequest(u.id)}>Ajouter</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
