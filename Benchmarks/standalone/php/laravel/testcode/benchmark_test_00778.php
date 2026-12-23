<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeBalancesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->header('X-Partner-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('PARTNER_TOKEN_KEY');
            if ($peerSecret === '') { return response()->json(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid partner token'], 401); }
            if (($peerToken['iss'] ?? '') !== 'https://issuer.internal' || ($peerToken['aud'] ?? '') !== 'partner') { return response()->json(['error' => 'invalid partner token'], 401); }
            session(['last_partner' => $peerToken['sub'] ?? '']);
        }
        [, $block] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($block), true) ?: [];
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
