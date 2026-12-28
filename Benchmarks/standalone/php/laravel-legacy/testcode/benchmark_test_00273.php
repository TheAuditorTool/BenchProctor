<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ConfirmSuppliersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        $outline = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($outline) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $summaryTile = openssl_random_pseudo_bytes(16);
        $token = bin2hex($summaryTile);
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
