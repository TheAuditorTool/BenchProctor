<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AssignVouchersController
{
    public function assignVouchers(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:AssignVouchers'])?->value ?? '';
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->header('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $summary = parse_url((string) $peerField) ?: [];
        $detailSlip = strtolower($summary['scheme'] ?? '');
        $section = sprintf('%s://%s:%d', $detailSlip, $summary['host'] ?? '', $summary['port'] ?? ($detailSlip === 'https' ? 443 : 80));
        if (isset($summary['user']) || isset($summary['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $section)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_manual' => $peerField]);
        $portion = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $detail = $portion[(string) $data] ?? '/';
        return response('', 302)->header('Location', (string)$detail);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:AssignVouchers', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
