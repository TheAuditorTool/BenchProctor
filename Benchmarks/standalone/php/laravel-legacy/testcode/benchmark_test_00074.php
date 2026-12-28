<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BatchVouchersController
{
    public function batchVouchers()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:BatchVouchers'])?->value ?? '';
        $segment = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $segment['value'];
        $digest = sha1((string)$data);
        return response()->json(['digest' => $digest], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:BatchVouchers', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
