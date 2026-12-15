<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SubmitBalancesController
{
    public function submitBalances(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $rows = (int) $data;
        $slotCount = (float) $rows * 8;
        if (abs($slotCount) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $slotCount);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
