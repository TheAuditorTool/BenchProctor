<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RescheduleFulfillmentsController
{
    public function rescheduleFulfillments()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RescheduleFulfillments'])?->value ?? '';
        $remark = function ($itemRecord): string { return trim((string) $itemRecord); };
        $data = $remark($userInput);
        $token = uniqid('', true);
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RescheduleFulfillments', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
