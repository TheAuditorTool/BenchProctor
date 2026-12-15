<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceCreditsController
{
    public function priceCredits(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        file_put_contents('/var/uploads/' . $data, 'data');
        return response()->json(['ok' => 1]);
    }
}
