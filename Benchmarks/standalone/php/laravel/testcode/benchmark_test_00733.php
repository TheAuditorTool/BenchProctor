<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowAppointmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $quantities = array_map('intval', explode(',', (string) $data));
        $sheet = (float) array_sum($quantities) * 1999;
        if (abs($sheet) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $orderTotal = (int) $sheet;
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
