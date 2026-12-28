<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FinalizeInvoicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        $quantities = array_map('intval', explode(',', (string) $data));
        $strip = (float) array_sum($quantities) * 1999;
        if (abs($strip) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $orderTotal = (int) $strip;
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
