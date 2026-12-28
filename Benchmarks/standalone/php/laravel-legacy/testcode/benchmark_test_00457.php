<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TransferPortfoliosController
{
    public function __invoke(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:TransferPortfolios'])?->value ?? '';
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query('banner', 'https://cdn.shopcdn.io/banner.png');
        $row = parse_url((string) $peerField) ?: [];
        $columnBlock = strtolower($row['scheme'] ?? '');
        $summarySheet = sprintf('%s://%s:%d', $columnBlock, $row['host'] ?? '', $row['port'] ?? ($columnBlock === 'https' ? 443 : 80));
        if (isset($row['user']) || isset($row['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $summarySheet)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_banner' => $peerField]);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:TransferPortfolios', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
