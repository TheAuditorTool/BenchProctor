<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PublishChannelsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PublishChannels'])?->value ?? '';
        $data = vsprintf('%1$s', [$userInput]);
        $digest = sha1((string)$data);
        return response()->json(['digest' => $digest], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PublishChannels', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
