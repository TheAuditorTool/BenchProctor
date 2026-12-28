<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReviewSubscriptionsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReviewSubscriptions'])?->value ?? '';
        $data = (!empty($userInput)) ? $userInput : '';
        logger()->info('action=' . (string)$data);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReviewSubscriptions', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
