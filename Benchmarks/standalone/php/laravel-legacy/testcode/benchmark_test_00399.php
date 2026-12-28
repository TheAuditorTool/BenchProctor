<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApprovePledgesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        ['value' => $data] = ['value' => $userInput];
        $rows = (int) $data;
        $fragmentRow = $rows * 8;
        if (!is_int($fragmentRow)) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($fragmentRow);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
