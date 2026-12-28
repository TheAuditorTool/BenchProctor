<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LockPledgesController
{
    public function __invoke(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:LockPledges'])?->value ?? '';
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->header('X-Weight', '2');
        $outline = (float)$peerField;
        session(['last_weight' => $outline]);
        $noticeLine = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $noticeLine);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:LockPledges', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
