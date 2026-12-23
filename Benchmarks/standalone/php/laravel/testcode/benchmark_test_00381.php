<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReconcileVehiclesController
{
    public function reconcileVehicles()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReconcileVehicles'])?->value ?? '';
        $phrase = explode(',', (string) $userInput);
        $memoPage = [];
        while (count($phrase)) { $memoPage[] = trim(array_shift($phrase)); }
        $data = implode(',', $memoPage);
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+#', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        logger()->info('action=' . (string)$data);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReconcileVehicles', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
