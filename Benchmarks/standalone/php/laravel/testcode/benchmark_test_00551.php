<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class MergeQuotesController
{
    public function mergeQuotes()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:MergeQuotes'])?->value ?? '';
        $sentence = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $sentence['value'];
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:MergeQuotes', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
