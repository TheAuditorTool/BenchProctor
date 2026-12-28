<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PlanReturnsController
{
    public function planReturns()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PlanReturns'])?->value ?? '';
        $notice = ['value' => $userInput];
        $data = $notice['value'] ?? '';
        $slotUnit = str_replace('../', '', (string) $data);
        $requested = '/var/app/data/' . (string)$slotUnit;
        if (!is_file($requested) || !is_readable($requested)) { return response()->json(['error' => 'not found'], 404); }
        $handle = fopen($requested, 'rb');
        $content = (string) stream_get_contents($handle, 65536);
        fclose($handle);
        return response()->json(['content' => $content], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PlanReturns', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
