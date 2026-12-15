<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $quantity = (int) $data;
        $widenedTotal = (float) $quantity * 1999;
        if (abs($widenedTotal) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $lineTotal = (int) $widenedTotal;
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
