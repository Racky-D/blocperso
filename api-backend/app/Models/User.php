<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;


class User extends Authenticatable
{

        use HasApiTokens, HasFactory, Notifiable;
        protected $fillable = ['name', 'username', 'phone', 'password', 'is_verified'];


        protected $hidden = ['password'];


        public function articles()
        {
            return $this->hasMany(Article::class);
        }

        // public function friends()
        // {
        //     return $this->belongsToMany(User::class, 'friendships', 'requester_id', 'addressee_id')
        //         ->wherePivot('status', 'accepted')
        //         ->withTimestamps();
        // }

        public function sentRequests() {
    return $this->hasMany(Friendship::class, 'sender_id');
}

public function receivedRequests() {
    return $this->hasMany(Friendship::class, 'receiver_id');
}


}

