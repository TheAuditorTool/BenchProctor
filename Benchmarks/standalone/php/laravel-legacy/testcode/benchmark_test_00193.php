<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeCreditsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $rows = (int) $data;
        $slotCount = $rows * 8;
        if (!is_int($slotCount)) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($slotCount);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
