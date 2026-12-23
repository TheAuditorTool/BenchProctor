<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LockKitsController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:LockKits'])?->value ?? '';
        $section = explode(',', (string) $userInput);
        $passageUnit = [];
        while (count($section)) { $passageUnit[] = trim(array_shift($section)); }
        $data = implode(',', $passageUnit);
        $sample = ltrim((string) $data, '/');
        $moved = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$sample);
        return response()->json(['moved' => $moved], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:LockKits', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
