<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PinSeasonsController
{
    public function pinSeasons(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PinSeasons'])?->value ?? '';
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $detail): string => strtoupper($detail[0]), (string) $userInput);
        $peerField = (string) $request->header('X-Compact', 'yes');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['compact' => $peerParsedBool, 'result' => $result], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PinSeasons', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
