<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergeSuppliersController
{
    public function mergeSuppliers(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $records = (int) $data;
        $frameBytes = (float) $records * 16;
        if (abs($frameBytes) >= PHP_INT_MAX) { return response()->json(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", (int) $frameBytes);
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
