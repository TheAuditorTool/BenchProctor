<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CloseTripsController
{
    public function closeTrips(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $records = (int) $data;
        $headingEntry = (float) $records * 16;
        if (abs($headingEntry) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", (int) $headingEntry);
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
