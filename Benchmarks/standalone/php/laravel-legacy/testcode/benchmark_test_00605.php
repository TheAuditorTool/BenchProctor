<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PrioritizeShiftsController
{
    public function prioritizeShifts(Request $request)
    {
        $userInput = $request->getContent();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $listing): string => strtoupper($listing[0]), (string) $userInput);
        $token = bin2hex(random_bytes(32));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
