<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReassignDiscountsController
{
    public function reassignDiscounts(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = ($userInput !== null) ? $userInput : '';
        $token = sodium_bin2base64((new \Random\Randomizer(new \Random\Engine\Secure()))->getBytes(24), SODIUM_BASE64_VARIANT_URLSAFE_NO_PADDING);
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return response()->json(['reset' => 'sent'], 200);
    }
}
