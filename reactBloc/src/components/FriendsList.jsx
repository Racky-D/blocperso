import React, { useEffect, useState } from "react";
import API from "../api/api";

export default function FriendsList() {
  const [friends, setFriends] = useState([]);
  const userId = JSON.parse(localStorage.getItem("user"))?.id;

  const fetchFriends = async () => {
    try {
      const res = await API.get("/friends"); // récupérer tous les amis, bloqués ou non
      setFriends(res.data);
    } catch (err) {
      console.error("Erreur fetch friends:", err);
    }
  };

  useEffect(() => {
    fetchFriends();
  }, []);

  const removeFriend = async (friendshipId) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet ami ?")) return;
    try {
      await API.delete(`/friends/${friendshipId}`);
      fetchFriends();
    } catch (err) {
      console.error("Erreur suppression ami :", err);
    }
  };

  const blockFriend = async (friendId) => {
    try {
      await API.post(`/friends/block/${friendId}`);
      fetchFriends(); // rafraîchir la liste mais ami toujours présent
    } catch (err) {
      console.error("Erreur blocage ami :", err);
    }
  };

  const unblockFriend = async (friendId) => {
    try {
      await API.post(`/friends/unblock/${friendId}`);
      fetchFriends();
    } catch (err) {
      console.error("Erreur déblocage ami :", err);
    }
  };

  return (
    <div>
      <h2>Mes amis</h2>
{friends.map((f) => {
  const ami = f.requester_id === userId ? f.addressee : f.requester;

  return (
    <div key={f.id} className="card mb-2">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <h5>{ami?.username || ami?.name}</h5>
          <small className="text-muted">{f.is_blocked ? "Bloqué" : "Actif"}</small>
        </div>
        <div className="btn-group btn-group-sm">
          <button className="btn btn-outline-danger" onClick={() => removeFriend(f.id)}>Supprimer</button>

          {f.is_blocked ? (
            <button className="btn btn-outline-success" onClick={() => unblockFriend(f.id)}>Débloquer</button>
          ) : (
            <button className="btn btn-outline-warning" onClick={() => blockFriend(f.id)}>Bloquer</button>
          )}
        </div>
      </div>
    </div>
  );
})}

    </div>
  );
}
