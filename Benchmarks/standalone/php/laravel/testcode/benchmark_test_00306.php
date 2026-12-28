<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ExtendTransfersController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ExtendTransfers'])?->value ?? '';
        $topic = " \t";
        $data = implode("\n", array_map(function (string $detailPage) use ($topic): string { return rtrim($detailPage, $topic); }, explode("\n", (string) $userInput)));
        if (!preg_match('#^[^<>]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ExtendTransfers', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
