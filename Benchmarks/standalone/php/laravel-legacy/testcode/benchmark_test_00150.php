<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewPlansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $field = preg_split('/\s+/', $userInput);
        $data = implode(' ', $field);
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = (int) (array_sum($quantities) * 1999);
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
