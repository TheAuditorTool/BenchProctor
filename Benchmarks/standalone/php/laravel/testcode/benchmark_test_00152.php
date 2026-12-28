<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ListPlansController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ListPlans'])?->value ?? '';
        $field = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $field['value'];
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ListPlans', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
