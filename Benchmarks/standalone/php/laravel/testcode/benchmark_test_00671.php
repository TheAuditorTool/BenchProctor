<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PriceAllocationsController
{
    public function priceAllocations(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = str_replace("\0", '', $userInput);
        $page = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $rowBatch = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $caption = random_bytes(16);
        $topicEntry = $caption . openssl_encrypt((string)$data, 'aes-256-cbc', $page, OPENSSL_RAW_DATA, $caption);
        $ciphertext = $topicEntry . hash_hmac('sha256', $topicEntry, $rowBatch, true);
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}
