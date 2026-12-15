<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class HoldCouponsController
{
    public function holdCoupons()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:HoldCoupons'])?->value ?? '';
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $quantities = array_map('intval', explode(',', (string) $data));
        $widenedTotal = (float) array_sum($quantities) * 1999;
        if (abs($widenedTotal) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $orderTotal = (int) $widenedTotal;
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:HoldCoupons', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
