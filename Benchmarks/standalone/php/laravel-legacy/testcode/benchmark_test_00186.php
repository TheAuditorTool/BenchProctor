<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SummarizeItinerariesController
{
    public function summarizeItineraries(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $extent = explode(',', (string) $userInput);
        $cellCard = [];
        while (count($extent)) { $cellCard[] = trim(array_shift($extent)); }
        $data = implode(',', $cellCard);
        $token = (string) (int) (lcg_value() * 1000000000000);
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
