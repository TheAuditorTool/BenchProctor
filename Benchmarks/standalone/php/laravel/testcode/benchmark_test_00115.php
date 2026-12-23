<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PinPledgesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $summary = preg_split('/\s+/', $userInput);
        $data = implode(' ', $summary);
        $segmentGroup = new \Random\Randomizer(new \Random\Engine\Mt19937());
        $token = bin2hex($segmentGroup->getBytes(16));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
