<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CancelClaimsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $column = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $column['value'];
        $requested = (int) $data;
        $allocated = (int) ($requested + 1);
        return response()->json(['allocated' => $allocated], 200);
    }
}
