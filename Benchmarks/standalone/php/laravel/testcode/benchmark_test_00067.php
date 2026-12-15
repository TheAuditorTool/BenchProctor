<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinBatchesController
{
    public function pinBatches(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $rows = (int) $data;
        $slotCount = $rows * 8;
        if (!is_int($slotCount)) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($slotCount);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
