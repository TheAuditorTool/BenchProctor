<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldContractsController
{
    public function holdContracts(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $upload = $request->file((string)$data);
        $value = $upload->getClientOriginalName();
        return response()->json(['name' => $value], 200);
    }
}
