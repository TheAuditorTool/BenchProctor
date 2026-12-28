<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $records = (int) $data;
        $postingLine = $records * 16;
        if (!is_int($postingLine)) { return response()->json(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", $postingLine);
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
