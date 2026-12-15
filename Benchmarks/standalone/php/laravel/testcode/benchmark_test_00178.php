<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReserveEnrollmentsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReserveEnrollments'])?->value ?? '';
        [$data] = explode("\0", (string) $userInput, 2);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        config(['tenant.display_name' => (string) $processed]);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReserveEnrollments', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
