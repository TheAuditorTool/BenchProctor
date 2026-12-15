<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenContractsController
{
    public function reopenContracts(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $jwtKey = (string) getenv('JWT_SIGNING_KEY');
        if ($jwtKey === '') { abort(503, 'token verification unavailable'); }
        $verifier = new \Firebase\JWT\Key($jwtKey, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $verifier);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
