<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Friendship extends Model
{
    protected $fillable = ['requester_id', 'addressee_id', 'status'];


    // L'utilisateur qui a envoyé la demande
    public function requester() {
        return $this->belongsTo(User::class, 'requester_id');
    }
    // L'utilisateur qui a reçu la demande
    public function addressee() {
        return $this->belongsTo(User::class, 'addressee_id');
    }




}



