<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BatchAppointmentsController
{
    public function batchAppointments(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $draft = base64_decode((string)$data, true) ?: '';
        $claims = openssl_decrypt(substr($draft, 28), 'aes-256-gcm', getenv('DATA_ENC_KEY'), OPENSSL_RAW_DATA, substr($draft, 0, 12), substr($draft, 12, 16));
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
