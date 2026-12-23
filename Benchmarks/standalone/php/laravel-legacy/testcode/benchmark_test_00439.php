<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PrioritizeSubscriptionsController
{
    public function prioritizeSubscriptions()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PrioritizeSubscriptions'])?->value ?? '';
        $part = function ($headingBlock): string { return trim((string) $headingBlock); };
        $data = $part($userInput);
        if (!preg_match('#^[\\w\\s./:-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        system('ping -c 1 -- ' . (string)$data);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PrioritizeSubscriptions', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
