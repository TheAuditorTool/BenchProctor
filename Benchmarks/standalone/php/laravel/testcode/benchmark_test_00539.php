<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ConfirmPackagesController
{
    public function confirmPackages(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ConfirmPackages'])?->value ?? '';
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query('back', '/home');
        $sectionSlip = (string) $peerField;
        if (!str_starts_with($sectionSlip, '/') || str_starts_with($sectionSlip, '//') || str_contains($sectionSlip, '\\') || preg_match('/[\x00-\x20]/', $sectionSlip)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_back' => $sectionSlip]);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ConfirmPackages', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
