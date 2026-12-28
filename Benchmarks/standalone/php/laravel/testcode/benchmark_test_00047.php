<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferPackagesController
{
    public function transferPackages(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $quantity = (int) $data;
        $summaryPiece = (float) $quantity * 1999;
        if (abs($summaryPiece) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $lineTotal = (int) $summaryPiece;
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
