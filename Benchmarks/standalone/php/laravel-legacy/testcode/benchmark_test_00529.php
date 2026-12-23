<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReviewTasksController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReviewTasks'])?->value ?? '';
        $content = explode(',', (string) $userInput);
        $tilePiece = [];
        while (count($content)) { $tilePiece[] = trim(array_shift($content)); }
        $data = implode(',', $tilePiece);
        $chunk = (float)$data;
        logger()->info('action=' . (string)$chunk);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReviewTasks', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
