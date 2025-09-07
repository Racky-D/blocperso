<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    // Recherche d'utilisateurs par username
    public function search(Request $request)
    {
        $q = $request->query('q'); // mot clé tapé

        $users = User::where('username', 'LIKE', "%$q%")
            ->where('id', '!=', Auth::id()) // exclure moi-même
            ->get();

        return response()->json($users);
    }
}
