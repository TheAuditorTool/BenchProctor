<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BatchFleetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = str_replace("\0", '', $userInput);
        $rows = (int) $data;
        $slotCount = $rows * 8;
        if (!is_int($slotCount)) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($slotCount);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
