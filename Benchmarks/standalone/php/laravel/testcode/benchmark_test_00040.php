<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignPurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $slot = explode(',', $userInput);
        $data = implode(' ', $slot);
        $requested = (int) $data;
        $allocated = $requested + 1;
        if (!is_int($allocated)) { return response()->json(['error' => 'request too large'], 400); }
        return response()->json(['allocated' => $allocated], 200);
    }
}
