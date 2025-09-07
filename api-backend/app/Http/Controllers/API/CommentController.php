<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Comment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth; 

class CommentController extends Controller
{
    // Voir commentaires d’un article
// Voir commentaires d’un article
public function index($articleId)
{
    // On récupère tous les commentaires de l'article, avec l'auteur
    $comments = Comment::where('article_id', $articleId)
        ->with('user')  // pour récupérer username, etc.
        ->latest()
        ->get();

    return response()->json($comments);
}

// Ajouter un commentaire
public function store(Request $request, $articleId)
{
    $article = Article::find($articleId);

    if (!$article) {
        return response()->json(['message' => 'Article introuvable'], 404);
    }

    if (!$article->allow_comments) {
        return response()->json(['message' => 'Commentaires non autorisés'], 403);
    }

    $request->validate([
        'content' => 'required|string|max:1000',
    ]);

    $comment = new Comment();
    $comment->content = $request->content;
    $comment->user_id = Auth::id();
    $comment->article_id = $articleId;

    try {
        $comment->save();
    } catch (\Exception $e) {
        return response()->json(['message' => 'Erreur serveur', 'error' => $e->getMessage()], 500);
    }

    return response()->json($comment, 201);
}


// Supprimer un commentaire
public function destroy($articleId, $commentId)
{
    $comment = Comment::findOrFail($commentId);
    $article = Article::findOrFail($articleId);

    if ($comment->user_id !== Auth::id() && $article->user_id !== Auth::id()) {
        return response()->json(['message' => 'Non autorisé'], 403);
    }

    $comment->delete();
    return response()->json(['message' => 'Commentaire supprimé']);
}



public function all()
{
    return Comment::with('user', 'article')->latest()->get();
}



}
