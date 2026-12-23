<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PauseRentalsController
{
    public function pauseRentals()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PauseRentals'])?->value ?? '';
        $slot = explode(',', $userInput);
        $data = implode(' ', $slot);
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+#', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $subjectField = DB::update('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return response()->json(['updated' => $subjectField], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PauseRentals', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
