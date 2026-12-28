<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ConfirmLeasesController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ConfirmLeases'])?->value ?? '';
        $data = ($userInput !== null) ? $userInput : '';
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^https?://(api\\.corp\\.lan|cdn\\.shopcdn\\.io).*$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $subject = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $detailSlip = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $section = $detailSlip->send($subject);
        return response()->json(['status' => $section->getStatusCode()], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ConfirmLeases', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
