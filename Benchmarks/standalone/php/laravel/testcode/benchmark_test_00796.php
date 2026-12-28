<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UpdateReturnsController
{
    public function updateReturns(Request $request)
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:UpdateReturns'])?->value ?? '';
        $data = "{$userInput}";
        $peerField = (string) $request->query('attachment', 'readme.md');
        if (!in_array((string)$peerField, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $peerCheckedPath = '/var/app/data/' . $peerField;
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return response()->json(['attachment' => is_file($peerCheckedPath), 'content' => $content], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:UpdateReturns', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
