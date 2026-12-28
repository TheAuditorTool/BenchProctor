<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RateRefundsController
{
    public function rateRefunds(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        preg_match('/\A(.*)\z/s', (string) $userInput, $partStack);
        $data = $partStack[1];
        $quantity = (int) $data;
        $titleStack = (float) $quantity * 1999;
        if (abs($titleStack) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $lineTotal = (int) $titleStack;
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
