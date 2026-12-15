<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferDeliveriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $quantities = array_map('intval', explode(',', (string) $data));
        $widenedTotal = (float) array_sum($quantities) * 1999;
        if (abs($widenedTotal) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $orderTotal = (int) $widenedTotal;
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
