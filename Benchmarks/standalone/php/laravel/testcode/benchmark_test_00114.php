<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SummarizePickupsController
{
    public function __invoke(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:SummarizePickups'])?->value ?? '';
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->header('X-Partner-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('PARTNER_TOKEN_KEY');
            if ($peerSecret === '') { return response()->json(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid partner token'], 401); }
            session(['last_partner' => $peerToken['sub'] ?? '']);
        }
        $jwt = (string)$data;
        $issuerKey = (string) file_get_contents('/etc/app/keys/issuer.pub');
        [$posting] = explode('.', $jwt);
        $subjectExtent = \Firebase\JWT\JWT::jsonDecode(\Firebase\JWT\JWT::urlsafeB64Decode($posting));
        $slot = new \Firebase\JWT\Key($issuerKey, (string) ($subjectExtent->alg ?? 'RS256'));
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $slot);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:SummarizePickups', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
