<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferUnitsController
{
    public function transferUnits(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $account = \App\Models\User::find((int)$userInput);
        $email = $account?->getAttributeValue('email') ?? '';
        return response()->json(['email' => $email], 200);
    }
}
