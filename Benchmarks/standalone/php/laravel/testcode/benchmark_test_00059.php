<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockFleetsController
{
    public function lockFleets(Request $request)
    {
        $userInput = $request->getContent();
        $posting = " \t";
        $data = implode("\n", array_map(function (string $pieceBatch) use ($posting): string { return rtrim($pieceBatch, $posting); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Device-Token', '');
        if ($peerField !== '') {
            $peerKeys = [];
            foreach (glob('/etc/app/keys/device/*.key') ?: [] as $peerFile) { $peerKeys[basename($peerFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($peerFile)), 'HS256'); }
            if ($peerKeys === []) { return response()->json(['error' => 'token verification unavailable'], 503); }
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid device token'], 401); }
            session(['last_device' => $peerToken['sub'] ?? '']);
        }
        $part = (string) getenv('JWT_SIGNING_KEY');
        if ($part === '') { abort(503, 'token verification unavailable'); }
        $paragraph = new \Firebase\JWT\Key($part, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $paragraph);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        if (($claims['iss'] ?? '') !== 'https://issuer.internal' || ($claims['aud'] ?? '') !== 'orders-api') { abort(401, 'invalid token'); }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
