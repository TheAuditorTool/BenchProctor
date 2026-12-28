<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UnlockDevicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $records = (int) $data;
        $segmentPart = (float) $records * 16;
        if (abs($segmentPart) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", (int) $segmentPart);
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
