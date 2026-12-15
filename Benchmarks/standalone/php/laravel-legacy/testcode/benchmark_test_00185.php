<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceSeasonsController
{
    public function priceSeasons(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
