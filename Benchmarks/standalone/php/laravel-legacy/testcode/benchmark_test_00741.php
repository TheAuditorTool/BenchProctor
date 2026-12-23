<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ActivateRostersController
{
    public function activateRosters(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sheet = [];
        foreach (explode(',', (string) $userInput) as $columnBlock) { $sheet[] = trim($columnBlock); }
        $data = implode(',', $sheet);
        $memo = base64_decode((string)$data, true) ?: '';
        $claims = openssl_decrypt(substr($memo, 28), 'aes-256-gcm', getenv('DATA_ENC_KEY'), OPENSSL_RAW_DATA, substr($memo, 0, 12), substr($memo, 12, 16));
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
