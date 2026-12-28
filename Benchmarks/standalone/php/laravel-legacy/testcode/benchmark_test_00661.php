<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendRostersController
{
    public function suspendRosters(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $block) { $data = $userInput; }
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = array_sum($quantities) * 1999;
        if (!is_int($orderTotal)) { return response()->json(['error' => 'quantity too large'], 400); }
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
