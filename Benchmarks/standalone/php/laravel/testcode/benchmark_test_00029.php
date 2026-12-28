<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReviewProductsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $summary = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $entryField = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $stripUnit = random_bytes(16);
        $blockEntry = $stripUnit . openssl_encrypt((string)$data, 'aes-256-cbc', $summary, OPENSSL_RAW_DATA, $stripUnit);
        $ciphertext = $blockEntry . hash_hmac('sha256', $blockEntry, $entryField, true);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
