<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DetailBalancesController
{
    public function detailBalances()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:DetailBalances'])?->value ?? '';
        $paragraph = explode(',', (string) $userInput);
        $itemCard = [];
        while (count($paragraph)) { $itemCard[] = trim(array_shift($paragraph)); }
        $data = implode(',', $itemCard);
        $phrase = '/var/app/data/' . basename($data);
        $moved = rename('/var/app/uploads/incoming.tmp', (string)$phrase);
        return response()->json(['moved' => $moved], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:DetailBalances', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
