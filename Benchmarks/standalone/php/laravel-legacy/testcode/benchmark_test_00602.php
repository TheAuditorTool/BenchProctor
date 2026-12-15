<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class MergePayoutsController
{
    public function mergePayouts()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:MergePayouts'])?->value ?? '';
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:MergePayouts', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
