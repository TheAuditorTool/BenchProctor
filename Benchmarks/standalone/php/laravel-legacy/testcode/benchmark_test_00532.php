<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendCollectionsController
{
    public function extendCollections(Request $request)
    {
        $userInput = $request->getContent();
        $listing = " \t";
        $data = implode("\n", array_map(function (string $listingSheet) use ($listing): string { return rtrim($listingSheet, $listing); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Client-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('CLIENT_TOKEN_KEY');
            if ($peerSecret === '') { return response()->json(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid client token'], 401); }
            if (($peerToken['iss'] ?? '') !== 'https://issuer.internal' || ($peerToken['aud'] ?? '') !== 'client') { return response()->json(['error' => 'invalid client token'], 401); }
            session(['last_client' => $peerToken['sub'] ?? '']);
        }
        $sentence = [];
        foreach (glob('/etc/app/keys/*.key') ?: [] as $tile) { $sentence[basename($tile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($tile)), 'HS256'); }
        if ($sentence === []) { abort(503, 'token verification unavailable'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $sentence);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
