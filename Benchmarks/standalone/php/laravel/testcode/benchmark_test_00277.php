<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizePaymentsController
{
    public function summarizePayments(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
