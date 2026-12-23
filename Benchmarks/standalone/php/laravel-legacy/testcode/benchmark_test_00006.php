<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizePaymentsController
{
    public function summarizePayments(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $phrase = (float)$userInput;
        $result = eval('return ' . (string)$phrase . ';');
        return response()->json(['result' => $result], 200);
    }
}
