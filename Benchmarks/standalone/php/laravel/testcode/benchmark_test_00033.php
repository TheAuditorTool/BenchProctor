<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ActivateLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        json_decode($data, true);
        return response()->json(['ok' => 1]);
    }
}
