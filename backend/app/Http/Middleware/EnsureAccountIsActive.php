<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAccountIsActive
{
    public function handle(
        Request $request,
        Closure $next
    ): Response {
        $user = $request->user();

        if (!$user || !$user->is_active || !$user->role) {
            return response()->json([
                'message' => 'Account access denied.',
            ], 403);
        }

        return $next($request);
    }
}