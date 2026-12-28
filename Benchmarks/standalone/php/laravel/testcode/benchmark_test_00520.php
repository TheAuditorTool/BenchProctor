<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RestorePrescriptionsController
{
    public function restorePrescriptions(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RestorePrescriptions'])?->value ?? '';
        preg_match('/\A(.*)\z/s', (string) $userInput, $quotePanel);
        $data = $quotePanel[1];
        $peerField = (string) $request->query('locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        return new \Illuminate\Http\JsonResponse(['ok' => 1], 200, ['Set-Cookie' => 'session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict']);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RestorePrescriptions', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
