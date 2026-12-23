<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceSurveysController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $data = array_values(array_filter([$userInput, null], fn ($remark) => $remark !== null))[0];
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
