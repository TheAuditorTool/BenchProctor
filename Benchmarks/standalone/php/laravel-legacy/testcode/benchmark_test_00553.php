<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BatchFleetsController
{
    public function batchFleets(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:BatchFleets'])?->value ?? '';
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query('banner', 'https://cdn.shopcdn.io/banner.png');
        $quote = parse_url((string) $peerField) ?: [];
        $rowField = strtolower($quote['scheme'] ?? '');
        $cell = sprintf('%s://%s:%d', $rowField, $quote['host'] ?? '', $quote['port'] ?? ($rowField === 'https' ? 443 : 80));
        if (isset($quote['user']) || isset($quote['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $cell)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_banner' => $peerField]);
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:BatchFleets', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
