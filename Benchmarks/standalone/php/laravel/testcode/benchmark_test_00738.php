<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AssignDispatchesController
{
    public function assignDispatches()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:AssignDispatches'])?->value ?? '';
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        return \Illuminate\Support\Facades\Redirect::away((string)$data);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:AssignDispatches', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
