<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DuplicateCartsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:DuplicateCarts'])?->value ?? '';
        $slot = explode(',', $userInput);
        $data = implode(' ', $slot);
        $stripUnit = DB::table('users')->where('id', $data)->update(['locked' => 1]);
        return response()->json(['updated' => $stripUnit], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:DuplicateCarts', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
