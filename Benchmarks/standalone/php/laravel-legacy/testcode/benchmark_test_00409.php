<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinLoansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = vsprintf('%1$s', [$userInput]);
        $phrase = realpath('/var/app/data/' . $data);
        if ($phrase === false || strpos($phrase, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $archived = copy((string)$phrase, '/var/app/archive/' . basename((string)$phrase));
        return response()->json(['archived' => $archived], 200);
    }
}
