<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UnlockDiscountsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:UnlockDiscounts'])?->value ?? '';
        $segmentStrip = ['value' => $userInput];
        $data = $segmentStrip['value'] ?? '';
        $blockGroup = (float)$data;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $blockGroup . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:UnlockDiscounts', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
