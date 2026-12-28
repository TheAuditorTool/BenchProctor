<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LockDriversController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $record = [];
        $record[] = (string) $userInput;
        $data = implode('', $record);
        $quantities = array_map('intval', explode(',', (string) $data));
        $outlineItem = (float) array_sum($quantities) * 1999;
        if (abs($outlineItem) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $orderTotal = (int) $outlineItem;
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
