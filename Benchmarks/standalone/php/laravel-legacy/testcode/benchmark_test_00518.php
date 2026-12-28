<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PublishPayoutsController
{
    public function publishPayouts()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PublishPayouts'])?->value ?? '';
        $posting = " \t";
        $data = implode("\n", array_map(function (string $segmentStrip) use ($posting): string { return rtrim($segmentStrip, $posting); }, explode("\n", (string) $userInput)));
        $note = (float)$data;
        logger()->info('action=' . (string)$note);
        return response()->json(['ok' => 1]);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PublishPayouts', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
