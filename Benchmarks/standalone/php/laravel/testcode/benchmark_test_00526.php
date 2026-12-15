<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RateDevicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $_coerced = (int)$data;
        $parsedId = $_coerced;
        DB::select('SELECT * FROM users WHERE id = \'' . $parsedId . '\'');
        return response()->json(['ok' => 1]);
    }
}
