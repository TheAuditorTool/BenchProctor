<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinAppointmentsController
{
    public function pinAppointments(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $quantity = (int) $data;
        $lineTotal = $quantity * 1999;
        if (!is_int($lineTotal)) { return response()->json(['error' => 'quantity too large'], 400); }
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
