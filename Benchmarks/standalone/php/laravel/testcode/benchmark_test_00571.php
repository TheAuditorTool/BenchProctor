<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeDeliveriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $topic = [];
        $topic[] = (string) $userInput;
        $data = implode('', $topic);
        $peerField = (string) $request->header('X-Partner-Token', '');
        if ($peerField !== '') {
            $peerKeys = [];
            foreach (glob('/etc/app/keys/partner/*.key') ?: [] as $peerFile) { $peerKeys[basename($peerFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($peerFile)), 'HS256'); }
            if ($peerKeys === []) { return response()->json(['error' => 'token verification unavailable'], 503); }
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid partner token'], 401); }
            session(['last_partner' => $peerToken['sub'] ?? '']);
        }
        $columnSheet = (string) getenv('JWT_SIGNING_KEY');
        if ($columnSheet === '') { abort(503, 'token verification unavailable'); }
        $card = new \Firebase\JWT\Key($columnSheet, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $card);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        if (($claims['iss'] ?? '') !== 'https://issuer.internal' || ($claims['aud'] ?? '') !== 'orders-api') { abort(401, 'invalid token'); }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
