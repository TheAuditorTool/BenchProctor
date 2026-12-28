<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferDeliveriesController
{
    public function transferDeliveries(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        file_put_contents('output.csv', (string)$userInput . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
