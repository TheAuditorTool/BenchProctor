<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class NotifySeasonsController
{
    public function notifySeasons(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:NotifySeasons'])?->value ?? '';
        $data = substr((string) $userInput, 0, 1048576);
        $peerField = (string) $request->query('expanded', 'no');
        $detailSheet = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $noticeColumn = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        config(['tenant.display_name' => (string) $noticeColumn]);
        return response()->json(['expanded' => $detailSheet, 'ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:NotifySeasons', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
