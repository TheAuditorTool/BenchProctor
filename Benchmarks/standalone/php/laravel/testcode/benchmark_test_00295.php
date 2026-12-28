<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BatchTransfersController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:BatchTransfers'])?->value ?? '';
        $slot = ['value' => $userInput];
        $data = $slot['value'] ?? '';
        if (session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $data]);
        return response()->json(['document' => $document], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:BatchTransfers', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
