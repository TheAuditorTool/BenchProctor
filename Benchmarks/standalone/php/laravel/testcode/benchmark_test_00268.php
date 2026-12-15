<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DetailInspectionsController
{
    public function detailInspections(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $records = (int) $data;
        $frameBytes = $records * 16;
        if (!is_int($frameBytes)) { return response()->json(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", $frameBytes);
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
