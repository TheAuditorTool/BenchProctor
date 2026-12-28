<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitTimesheetsController
{
    public function submitTimesheets(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $sampleCard = max(0, min((int)$data, 1048576));
        $rows = (int) $sampleCard;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
