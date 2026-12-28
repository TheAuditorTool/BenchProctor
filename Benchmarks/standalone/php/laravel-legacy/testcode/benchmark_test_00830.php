<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class HoldCarriersController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:HoldCarriers'])?->value ?? '';
        $paragraph = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $paragraph['value'];
        $digest = hash_hmac('sha256', (string)$data, (string) getenv('DIGEST_KEY'));
        return response()->json(['digest' => $digest], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:HoldCarriers', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
