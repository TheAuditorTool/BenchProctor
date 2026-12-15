<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReserveRefundsController
{
    public function reserveRefunds(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $records = (int) $data;
        $frameBytes = (float) $records * 16;
        if (abs($frameBytes) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", (int) $frameBytes);
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
