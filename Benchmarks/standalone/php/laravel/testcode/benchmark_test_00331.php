<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TrackDiscountsController
{
    public function trackDiscounts(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $heading = preg_split('/\s+/', $userInput);
        $data = implode(' ', $heading);
        $records = (int) $data;
        $subjectExtent = (float) $records * 16;
        if (abs($subjectExtent) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", (int) $subjectExtent);
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
