<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankTripsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $part = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($part) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $rows = (int) $data;
        $elementStrip = (float) $rows * 8;
        if (abs($elementStrip) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $elementStrip);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
