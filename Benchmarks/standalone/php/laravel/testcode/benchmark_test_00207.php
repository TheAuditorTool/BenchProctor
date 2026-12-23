<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DetailSurveysController
{
    public function detailSurveys(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $strip = explode(',', $userInput);
        $data = implode(' ', $strip);
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = array_sum($quantities) * 1999;
        if (!is_int($orderTotal)) { return response()->json(['error' => 'quantity too large'], 400); }
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
