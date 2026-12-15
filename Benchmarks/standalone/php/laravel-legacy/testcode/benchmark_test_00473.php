<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmAddressesController
{
    public function confirmAddresses(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $upload = $request->file((string)$data);
        $value = $upload->getClientOriginalName();
        return response()->json(['name' => $value], 200);
    }
}
