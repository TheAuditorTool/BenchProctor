<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EstimateTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
