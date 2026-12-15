<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReconcilePatientsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $_coerced = (float)$data;
        $processed = $_coerced;
        $result = eval('return ' . (string)$processed . ';');
        return response()->json(['result' => $result], 200);
    }
}
