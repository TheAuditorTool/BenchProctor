<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReviewPledgesController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReviewPledges'])?->value ?? '';
        $form = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $form->payload;
        $records = (int) $data;
        $frameBytes = $records * 16;
        if (!is_int($frameBytes)) { return response()->json(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", $frameBytes);
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReviewPledges', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
