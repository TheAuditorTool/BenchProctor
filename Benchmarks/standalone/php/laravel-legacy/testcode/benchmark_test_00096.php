<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TallyCollectionsController
{
    public function tallyCollections()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:TallyCollections'])?->value ?? '';
        $data = (!empty($userInput)) ? $userInput : '';
        $pieceGroup = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        logger()->info('action=' . (string)$pieceGroup);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:TallyCollections', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
