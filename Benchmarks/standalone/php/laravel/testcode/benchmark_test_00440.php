<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UpdateProductsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $text = base64_decode((string)$data, true) ?: '';
        $subjectExtent = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $quote = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $heading = substr($text, 0, -32);
        $claims = hash_equals(hash_hmac('sha256', $heading, $subjectExtent, true), substr($text, -32)) ? openssl_decrypt(substr($heading, 16), 'aes-256-cbc', $quote, OPENSSL_RAW_DATA, substr($heading, 0, 16)) : false;
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
