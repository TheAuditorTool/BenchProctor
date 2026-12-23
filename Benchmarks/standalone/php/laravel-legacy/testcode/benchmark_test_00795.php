<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RestoreBidsController
{
    public function restoreBids(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        ['value' => $data] = ['value' => $userInput];
        $sheet = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $fragmentLot = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $excerpt = random_bytes(16);
        $memo = $excerpt . openssl_encrypt((string)$data, 'aes-256-cbc', $sheet, OPENSSL_RAW_DATA, $excerpt);
        $ciphertext = $memo . hash_hmac('sha256', $memo, $fragmentLot, true);
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}
