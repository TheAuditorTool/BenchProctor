<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PricePromotionsController
{
    public function pricePromotions(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        [, $claimsPart] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($claimsPart), true) ?: [];
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
