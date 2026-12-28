<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceListingsController
{
    public function priceListings(Request $request)
    {
        $userInput = $request->getContent();
        $data = substr((string) $userInput, 0, 1048576);
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = array_sum($quantities) * 1999;
        if (!is_int($orderTotal)) { return response()->json(['error' => 'quantity too large'], 400); }
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
