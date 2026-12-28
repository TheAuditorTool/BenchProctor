<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeCartsController
{
    public function resumeCarts(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = vsprintf('%1$s', [$userInput]);
        $quantity = (int) $data;
        $lineTotal = $quantity * 1999;
        if (!is_int($lineTotal)) { return response()->json(['error' => 'quantity too large'], 400); }
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
