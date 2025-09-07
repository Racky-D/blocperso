<?php
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\ArticleController;
use App\Http\Controllers\API\CommentController;
use App\Http\Controllers\API\FriendController;
use App\Http\Controllers\API\UserController;
use Illuminate\Support\Facades\Route;

// Auth & OTP
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/request-otp', [AuthController::class, 'requestOtp']);
Route::post('/auth/verify-otp', [AuthController::class, 'verifyOtp']);
Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/user', fn() => auth()->user())->middleware('auth:sanctum');


Route::middleware('auth:sanctum')->group(function () {

    // Articles
    Route::get('/articles', [ArticleController::class, 'index']);
    Route::post('/articles', [ArticleController::class, 'store']);
    Route::put('/articles/{id}', [ArticleController::class, 'update']);
    Route::delete('/articles/{id}', [ArticleController::class, 'destroy']);
    Route::get('/articles/recent', [ArticleController::class, 'recent']);
    Route::get('/articles/friends', [ArticleController::class, 'friendsArticles']);

    // Commentaires
    Route::get('/articles/{article}/comments', [CommentController::class, 'index']);
    Route::post('/articles/{article}/comments', [CommentController::class, 'store']);
    Route::delete('/articles/{article}/comments/{comment}', [CommentController::class, 'destroy']);


    // pour recherche des users
    Route::get('/users', [FriendController::class, 'listUsers']);
    Route::get('/users/search/{query}', [FriendController::class, 'searchUsers']);

    //ami
    Route::post('/friends/send/{id}', [FriendController::class, 'sendRequest']);
    Route::get('/friends/requests', [FriendController::class, 'requests']);
    Route::post('/friends/respond/{id}', [FriendController::class, 'respond']);
    Route::get('/friends', [FriendController::class, 'friends']);
    Route::delete('/friends/{id}', [FriendController::class, 'remove']);
    Route::post('/friends/unblock/{friendshipId}', [FriendController::class, 'unblock']);
    Route::post('/friends/block/{friendshipId}', [FriendController::class, 'block']);


});

Route::middleware('auth:sanctum')->post('/friends/block/{id}', [FriendController::class, 'block']);
Route::middleware('auth:sanctum')->get('/users/search', [UserController::class, 'search']);
Route::middleware('auth:sanctum')->get('/articles/my', [ArticleController::class, 'myArticles']);
Route::middleware('auth:sanctum')->get('/comments', [CommentController::class, 'all']);