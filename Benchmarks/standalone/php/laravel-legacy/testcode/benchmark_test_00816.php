<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReserveWorkordersController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReserveWorkorders'])?->value ?? '';
        $data = vsprintf('%1$s', [$userInput]);
        $topicGroup = max(0, min((int)$data, 1048576));
        $rows = (int) $topicGroup;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return response()->json(['slots' => $slots->getSize()], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReserveWorkorders', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
