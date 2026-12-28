<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RateBenefitsController
{
    public function rateBenefits(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return response()->json(['ok' => 1]);
    }
}
