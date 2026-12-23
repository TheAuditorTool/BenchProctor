<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TrackCreditsController
{
    public function trackCredits(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $remark) { $data = $userInput; }
        $quantity = (int) $data;
        $portionTile = (float) $quantity * 1999;
        if (abs($portionTile) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $lineTotal = (int) $portionTile;
        return response()->json(['line_total_cents' => $lineTotal], 200);
    }
}
