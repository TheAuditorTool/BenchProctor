<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldDiscountsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = "{$userInput}";
        $rows = (int) $data;
        $slotCount = (float) $rows * 8;
        if (abs($slotCount) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $slotCount);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
