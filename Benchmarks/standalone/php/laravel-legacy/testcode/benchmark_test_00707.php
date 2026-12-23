<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ListOrdersController
{
    public function __invoke(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ListOrders'])?->value ?? '';
        $notice = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($notice) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $upload = $request->file((string)$data);
        $value = $upload->getClientOriginalName();
        return response()->json(['name' => $value], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ListOrders', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
