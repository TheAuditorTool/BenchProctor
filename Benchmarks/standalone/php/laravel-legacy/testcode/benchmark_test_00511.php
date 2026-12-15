<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailReturnsController
{
    public function detailReturns(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $_coerced = max(0, min((int)$data, 1048576));
        $boundedVal = $_coerced;
        $rows = (int) $boundedVal;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
