<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendEstimatesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $pageExtent = Validator::make(['value' => $userInput], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%]+$#D']]);
        if ($pageExtent->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('output.csv', (string)$userInput . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
