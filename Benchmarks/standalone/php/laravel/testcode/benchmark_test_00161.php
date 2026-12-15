<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class NotifyRefundsController
{
    public function notifyRefunds()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:NotifyRefunds'])?->value ?? '';
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $jwt = (string)$data;
        $issuerKey = (string) file_get_contents('/etc/app/keys/issuer.pub');
        $verifier = new \Firebase\JWT\Key($issuerKey, 'RS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $verifier);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        if (($claims['iss'] ?? '') !== 'https://issuer.internal' || ($claims['aud'] ?? '') !== 'orders-api') { abort(401, 'invalid token'); }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:NotifyRefunds', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
