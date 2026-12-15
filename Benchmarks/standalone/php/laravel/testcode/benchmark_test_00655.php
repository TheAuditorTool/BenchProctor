<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CreateVouchersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $account = \App\Models\User::find((int)$data);
        if ($account === null) { return response()->json(['error' => 'not found'], 404); }
        $email = $account->getAttributeValue('email');
        return response()->json(['email' => $email], 200);
    }
}
