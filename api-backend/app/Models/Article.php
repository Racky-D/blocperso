<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Article extends Model
{
    use HasFactory, SoftDeletes;

    // Les champs qu’on peut remplir via create()
    protected $fillable = [
        'user_id',
        'title',
        'content',
        'is_public',
        'allow_comments',
        'status',
        'scheduled_at',
        'published_at',
    ];

    // Relation avec l'utilisateur (propriétaire de l'article)
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    
    // Scope pour récupérer les articles publiés
    public function scopePublished($query)
    {
        return $query->where('status', 'published')
                     ->where(function($q) {
                         $q->where('is_public', true)
                           ->orWhere('user_id', auth()->id());
                     });
    }

    // Scope pour récupérer les articles d'un utilisateur ou de ses amis
    public function scopeForUserAndFriends($query, $user)
    {
        // $user->friends() doit retourner la liste des amis acceptés
        $friendIds = $user->friends()->pluck('id')->toArray();
        $friendIds[] = $user->id;

        return $query->whereIn('user_id', $friendIds)
                     ->orderBy('created_at', 'desc');
    }

    public function comments() {
    return $this->hasMany(Comment::class);
}

}
