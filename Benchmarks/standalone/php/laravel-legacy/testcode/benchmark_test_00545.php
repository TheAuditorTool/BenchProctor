<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PausePricesController
{
    public function pausePrices(Request $request)
    {
        $userInput = $request->header('Host', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $fragment): string => strtoupper($fragment[0]), (string) $userInput);
        $peerField = (string) $request->header('X-Device-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('DEVICE_TOKEN_KEY');
            if ($peerSecret === '') { return response()->json(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid device token'], 401); }
            session(['last_device' => $peerToken['sub'] ?? '']);
        }
        $sentenceSlip = (string) getenv('JWT_SIGNING_KEY');
        if ($sentenceSlip === '') { abort(503, 'token verification unavailable'); }
        $caption = new \Firebase\JWT\Key($sentenceSlip, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $caption);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
