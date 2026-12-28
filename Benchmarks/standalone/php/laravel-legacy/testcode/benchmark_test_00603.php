<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PublishRegistrationsController
{
    public function publishRegistrations(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PublishRegistrations'])?->value ?? '';
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->header('X-Weight', '2');
        $clause = (float)$peerField;
        session(['last_weight' => $clause]);
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $data);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PublishRegistrations', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
