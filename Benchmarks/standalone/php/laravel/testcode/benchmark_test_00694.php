<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CancelCreditsController
{
    public function cancelCredits()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:CancelCredits'])?->value ?? '';
        $processed = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$userInput);
        logger()->info('action=' . (string)$processed);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:CancelCredits', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
