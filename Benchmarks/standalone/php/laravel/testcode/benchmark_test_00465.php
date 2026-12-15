<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ActivateRostersController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ActivateRosters'])?->value ?? '';
        $data = vsprintf('%1$s', [$userInput]);
        $verifier = [];
        foreach (glob('/etc/app/keys/*.key') ?: [] as $keyFile) { $verifier[basename($keyFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($keyFile)), 'HS256'); }
        if ($verifier === []) { abort(503, 'token verification unavailable'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $verifier);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ActivateRosters', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
