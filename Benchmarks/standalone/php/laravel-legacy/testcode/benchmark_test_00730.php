<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UpdateDeliveriesController
{
    public function __invoke(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:UpdateDeliveries'])?->value ?? '';
        $entry = function ($summaryTile): string { return trim((string) $summaryTile); };
        $data = $entry($userInput);
        $peerField = (string) $request->header('X-Drafts', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $report = \Illuminate\Support\Facades\Cache::get('report:' . (int)$data);
        if (!is_array($report)) { return abort(404, 'not found'); }
        return response()->json(['drafts' => $peerField !== '', 'report' => $report['body'] ?? ''], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:UpdateDeliveries', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
