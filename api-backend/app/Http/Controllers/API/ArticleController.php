<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Comment;
use App\Models\Friendship;
use Illuminate\Http\Request;
use App\Models\Article;
use Illuminate\Support\Facades\Auth;

class ArticleController extends Controller
{
    // Liste tous les articles de l'utilisateur et de ses amis
public function index()
{
    $userId = Auth::id();

    // Articles de l'utilisateur et de ses amis
    $friendIds = Friendship::where(function($q) use ($userId){
        $q->where('requester_id', $userId)
          ->orWhere('addressee_id', $userId);
    })
    ->where('status', 'accepted')
    ->pluck('requester_id', 'addressee_id') // ids des amis
    ->flatten()
    ->toArray();

    $articles = Article::with('user', 'comments.user') // ⚡ important pour commentaires + user
        ->where('user_id', $userId)
        ->orWhereIn('user_id', $friendIds)
        ->latest()
        ->get();

    return response()->json($articles);
}

 // Créer un article
public function store(Request $request)
{
    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'content' => 'required|string',
        'is_public' => 'boolean',
        'allow_comments' => 'boolean',
    ]);

    $article = Article::create([
        'title' => $validated['title'],
        'content' => $validated['content'],
        'is_public' => $validated['is_public'] ?? false,
        'allow_comments' => $validated['allow_comments'] ?? true,
        'user_id' => Auth::id(),
    ]);

    return response()->json($article, 201);
}




    // Mettre à jour un article
    public function update(Request $request, $id)
    {
        $article = Article::where('user_id', Auth::id())->findOrFail($id);

        $data = $request->validate([
            'title' => 'string|max:255',
            'content' => 'string',
            'is_public' => 'boolean',
            'allow_comments' => 'boolean',
        ]);

        $article->update($data);

        return response()->json($article);
    }

    // Supprimer un article
    public function destroy($id)
    {
        $article = Article::where('user_id', Auth::id())->findOrFail($id);
        $article->delete();

        return response()->json(['message' => 'Article supprimé']);
    }

    public function recent()
{
    $userId = Auth::id();

    $articles = Article::with('user')
        ->where('user_id', $userId)
        ->orWhereIn('user_id', function($query) use ($userId) {
            $query->select('addressee_id')
                  ->from('friendships')
                  ->where('requester_id', $userId)
                  ->where('status', 'accepted');
        })
        ->latest()
        ->take(5) // seulement 5 articles récents
        ->get();

    return response()->json($articles);
}

public function friendsArticles()
{
    $user = auth()->user();

    $friends = Friendship::where(function($q) use ($user) {
            $q->where('requester_id', $user->id)
              ->orWhere('addressee_id', $user->id);
        })
        ->where('status', 'accepted')
        ->where('is_blocked', false) // ✅ ne pas inclure les bloqués
        ->get();

    $friendIds = $friends->map(function ($f) use ($user) {
        return $f->requester_id == $user->id ? $f->addressee_id : $f->requester_id;
    });

    $articles = \App\Models\Article::whereIn('user_id', $friendIds)
        ->with('user')
        ->get();

    return response()->json($articles);
}

public function myArticles(Request $request) {
    return Article::where('user_id', $request->user()->id)->get();
}



}
