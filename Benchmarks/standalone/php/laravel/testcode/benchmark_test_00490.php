<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferSurveysController
{
    public function transferSurveys(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $data = str_replace("\0", '', $userInput);
        $piece = max(0, min((int)$data, 1048576));
        $rows = (int) $piece;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
