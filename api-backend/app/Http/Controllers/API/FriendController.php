<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use App\Models\Friendship;

class FriendController extends Controller
{
    // Voir tous les utilisateurs sauf soi
    public function listUsers() {
        return User::where('id', '!=', Auth::id())->get();
    }

    // Envoyer une demande
    public function sendRequest($id)
    {
        $userId = Auth::id();
        \Log::info("Demande d'ami envoyée par $userId vers $id");

        if ($userId == $id) {
            return response()->json(['message' => 'Impossible de s’ajouter soi-même'], 400);
        }

        $exists = Friendship::where(function ($q) use ($userId, $id) {
            $q->where('requester_id', $userId)
            ->where('addressee_id', $id);
        })->orWhere(function ($q) use ($userId, $id) {
            $q->where('requester_id', $id)
            ->where('addressee_id', $userId);
        })
        ->whereIn('status', ['pending', 'accepted'])
        ->exists();


        if ($exists) {
            return response()->json(['message' => 'Demande déjà existante ou acceptée'], 400);
        }

        $friendship = Friendship::create([
            'requester_id' => $userId,
            'addressee_id' => $id,
            'status' => 'pending',
        ]);

        return response()->json($friendship, 201);
    }

    // Voir mes demandes reçues
    public function requests(Request $req) {
        return Friendship::where('addressee_id', $req->user()->id)
            ->where('status', 'pending')
            ->with('requester')
            ->get();
    }

    // Accepter ou refuser une demande
    public function respond(Request $req, $id) {
        $friendship = Friendship::where('id', $id)
            ->where('addressee_id', Auth::id())
            ->firstOrFail();

        $friendship->status = $req->status; // "accepted" ou "declined"
        $friendship->save();

        return response()->json($friendship);
    }

    // Voir mes amis
public function friends() {
    return Friendship::where(function ($q) {
            $q->where('requester_id', Auth::id())
              ->orWhere('addressee_id', Auth::id());
        })
        ->where('status', 'accepted')
        ->with(['requester', 'addressee'])
        ->get(); // ✅ ne filtre plus les bloqués
}


    // Rechercher des utilisateurs par username
    public function search(Request $request)
    {
        $q = $request->query('q');
        $userId = Auth::id();

        $users = User::where('username', 'LIKE', "%$q%")
            ->where('id', '!=', $userId)
            ->get();

        return response()->json($users);
    }

    public function searchUsers($query)
    {
        return User::where('username', 'like', "%{$query}%")
                   ->orWhere('phone', 'like', "%{$query}%")
                   ->where('id', '!=', Auth::id())
                   ->get();
    }

    // Supprimer un ami
    public function remove($id) {
        $friendship = Friendship::findOrFail($id);
        if ($friendship->requester_id !== auth()->id() && $friendship->addressee_id !== auth()->id()) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }
        $friendship->delete();
        return response()->json(['message' => 'Ami supprimé']);
    }


public function allFriends() {
    return Friendship::where(function ($q) {
            $q->where('requester_id', Auth::id())
              ->orWhere('addressee_id', Auth::id());
        })
        ->where('status', 'accepted')
        ->with(['requester', 'addressee'])
        ->get();
}

// Bloquer un ami
public function block($friendshipId)
{
    $friendship = Friendship::findOrFail($friendshipId);

    if ($friendship->requester_id !== auth()->id() && $friendship->addressee_id !== auth()->id()) {
        return response()->json(['message' => 'Non autorisé'], 403);
    }

    $friendship->is_blocked = true;
    $friendship->save();

    return response()->json([
        'message' => 'Ami bloqué avec succès',
        'friendship' => $friendship
    ]);
}

// Débloquer un ami
public function unblock($friendshipId)
{
    $friendship = Friendship::findOrFail($friendshipId);

    if ($friendship->requester_id !== auth()->id() && $friendship->addressee_id !== auth()->id()) {
        return response()->json(['message' => 'Non autorisé'], 403);
    }

    $friendship->is_blocked = false;
    $friendship->save();

    return response()->json([
        'message' => 'Ami débloqué avec succès',
        'friendship' => $friendship
    ]);
}


}
