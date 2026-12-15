<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmForecastsController
{
    public function confirmForecasts(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = (int) (array_sum($quantities) * 1999);
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
