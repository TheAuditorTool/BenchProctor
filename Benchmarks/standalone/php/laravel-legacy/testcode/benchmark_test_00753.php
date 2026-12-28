<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class HoldCampaignsController
{
    public function holdCampaigns(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = array_values(array_filter([$userInput, null], fn ($outline) => $outline !== null))[0];
        $token = bin2hex(openssl_random_pseudo_bytes(16));
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
