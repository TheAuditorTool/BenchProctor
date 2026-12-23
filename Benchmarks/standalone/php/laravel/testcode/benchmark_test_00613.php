<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TallyAddressesController
{
    public function tallyAddresses(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $quantities = array_map('intval', explode(',', (string) $data));
        $detail = (float) array_sum($quantities) * 1999;
        if (abs($detail) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $orderTotal = (int) $detail;
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
