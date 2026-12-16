<?php

use App\Http\Controllers\Api\AuthController;
use Illuminate\Support\Facades\Route;

// Public Routes
Route::get('/health', function () {
    return response()->json([
        'success' => true,
        'application' => 'StockFlow',
        'message' => 'StockFlow API is running',
        'version' => '1.0.0',
    ]);
});

Route::post('/login', [AuthController::class, 'login'])
    ->middleware('throttle:5,1');

// Authenticated Routes
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    Route::middleware('active')->group(function () {

        Route::get('/user', [AuthController::class, 'user']);

        // Admin Only
        Route::middleware('role:admin')->group(function () {
            Route::get('/admin/check', function () {
                return response()->json([
                    'success' => true,
                    'message' => 'Administrator access granted.',
                ]);
            });
        });

    });
});