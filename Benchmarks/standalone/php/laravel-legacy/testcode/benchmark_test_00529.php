<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignAssetsController
{
    public function assignAssets(Request $request)
    {
        $userInput = $request->json('payload', '');
        $form = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $form->payload;
        $quantity = (int) $data;
        $lineTotal = $quantity * 1999;
        if (!is_int($lineTotal)) { return response()->json(['error' => 'quantity too large'], 400); }
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
