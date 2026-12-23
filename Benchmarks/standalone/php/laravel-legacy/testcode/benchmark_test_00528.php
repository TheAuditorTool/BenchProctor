<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $caption): string => strtoupper($caption[0]), (string) $userInput);
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = array_sum($quantities) * 1999;
        if (!is_int($orderTotal)) { return response()->json(['error' => 'quantity too large'], 400); }
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
