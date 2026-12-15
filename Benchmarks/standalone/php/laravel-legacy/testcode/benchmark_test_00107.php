<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmMilestonesController
{
    public function confirmMilestones(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $quantities = array_map('intval', explode(',', (string) $data));
        $widenedTotal = (float) array_sum($quantities) * 1999;
        if (abs($widenedTotal) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $orderTotal = (int) $widenedTotal;
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
