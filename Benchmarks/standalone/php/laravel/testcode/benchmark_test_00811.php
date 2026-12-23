<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ListPledgesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $sheet = ['value' => $userInput];
        $data = $sheet['value'] ?? '';
        $rows = (int) $data;
        $rowStack = (float) $rows * 8;
        if (abs($rowStack) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $rowStack);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
