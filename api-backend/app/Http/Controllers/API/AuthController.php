<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller; 
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Otp;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // Méthode register
public function register(Request $request)
{
    $data = $request->validate([
        'name' => 'required|string',
        'username' => 'required|string|unique:users,username',
        'phone' => 'required|string|unique:users,phone',
        'password' => 'required|string|min:6',
    ]);

    $user = User::create([
        'name' => $data['name'],
        'username' => $data['username'],
        'phone' => $data['phone'],
        'password' => Hash::make($data['password']),
    ]);

    // Générer OTP (ici fixe pour dev)
    $otpCode = '1111';
    Otp::create([
        'user_id' => $user->id,
        'otp' => $otpCode,
    ]);

    // Renvoie l’OTP pour dev
    return response()->json([
        'message' => 'Utilisateur créé, voici votre OTP pour test',
        'otp' => $otpCode,
        'phone' => $user->phone
    ]);
}


    // Méthode verifyOtp
    public function verifyOtp(Request $request)
    {
        $data = $request->validate([
            'phone' => 'required|string|exists:users,phone',
            'otp' => 'required|string',
        ]);

        $user = User::where('phone', $data['phone'])->first();

        $otp = Otp::where('user_id', $user->id)
                  ->where('otp', $data['otp'])
                  ->latest()
                  ->first();

        if (!$otp) {
            return response()->json(['message' => 'OTP invalide'], 422);
        }

        // $user->is_verified = true;
        // $user->save();

        $otp->delete();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json(['message' => 'Utilisateur vérifié', 'token' => $token]);
    }



public function login(Request $request)
{
    $data = $request->validate([
        'username' => 'required|string',
        'password' => 'required|string',
    ]);

    $user = User::where('username', $data['username'])->first();

    if (!$user || !Hash::check($data['password'], $user->password)) {
        return response()->json(['message' => 'Identifiants invalides'], 401);
    }

    // Génération du token Sanctum
    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'message' => 'Connexion réussie',
        'token' => $token,
        'user' => $user,
    ]);
}

}
