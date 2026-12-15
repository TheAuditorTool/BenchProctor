<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldShiftsController
{
    public function holdShifts(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $account = \App\Models\User::find((int)$data);
        if ($account === null) { return response()->json(['error' => 'not found'], 404); }
        $email = $account->getAttributeValue('email');
        return response()->json(['email' => $email], 200);
    }
}
