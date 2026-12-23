<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishReservationsController
{
    public function publishReservations(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $account = \App\Models\User::find((int)$data);
        if ($account === null) { return response()->json(['error' => 'not found'], 404); }
        $email = $account->getAttributeValue('email');
        return response()->json(['email' => $email], 200);
    }
}
