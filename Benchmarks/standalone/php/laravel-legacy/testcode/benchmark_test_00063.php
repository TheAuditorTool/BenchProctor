<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyBidsController
{
    public function tallyBids(Request $request)
    {
        $userInput = $request->getContent();
        $part = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($part) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
