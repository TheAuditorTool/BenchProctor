<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitFleetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        $block = ['value' => $userInput];
        $data = $block['value'] ?? '';
        $records = (int) $data;
        $subjectSlip = $records * 16;
        if (!is_int($subjectSlip)) { return response()->json(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", $subjectSlip);
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
