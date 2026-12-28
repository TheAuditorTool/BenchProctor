<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinListingsController
{
    public function pinListings(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = vsprintf('%1$s', [$userInput]);
        $quantities = array_map('intval', explode(',', (string) $data));
        if (count($quantities) > 1000 || min($quantities) < 0 || max($quantities) > 10000) { return response()->json(['error' => 'quantity out of range'], 400); }
        $orderTotal = (int) (array_sum($quantities) * 1999);
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
