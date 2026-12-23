<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RateRentalsController
{
    public function rateRentals(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $caption): string => strtoupper($caption[0]), (string) $userInput);
        $postingEntry = max(0, min((int)$data, 1048576));
        $quantity = (int) $postingEntry;
        $lineTotal = intval($quantity * 1999);
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
