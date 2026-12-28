<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PinRatingsController
{
    public function pinRatings()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PinRatings'])?->value ?? '';
        $data = "{$userInput}";
        $entryField = (float)$data;
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$entryField . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PinRatings', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
