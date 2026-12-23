<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BatchChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $passage = [];
        $passage[] = (string) $userInput;
        $data = implode('', $passage);
        $quantity = (int) $data;
        $remarkRecord = (float) $quantity * 1999;
        if (abs($remarkRecord) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $lineTotal = (int) $remarkRecord;
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
