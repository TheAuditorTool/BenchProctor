<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveBudgetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $column = preg_split('/\s+/', $userInput);
        $data = implode(' ', $column);
        $quantities = array_map('intval', explode(',', (string) $data));
        $headingLot = (float) array_sum($quantities) * 1999;
        if (abs($headingLot) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $orderTotal = (int) $headingLot;
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
