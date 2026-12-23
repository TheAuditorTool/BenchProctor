<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CreateReceiptsController
{
    public function createReceipts(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $quantity = (int) $userInput;
        $extent = (float) $quantity * 1999;
        if (abs($extent) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $lineTotal = (int) $extent;
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
