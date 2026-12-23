<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelAgreementsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $data = sprintf('%s', $userInput);
        $caption = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $columnEntry = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $block = random_bytes(16);
        $excerpt = $block . openssl_encrypt((string)$data, 'aes-256-cbc', $caption, OPENSSL_RAW_DATA, $block);
        $ciphertext = $excerpt . hash_hmac('sha256', $excerpt, $columnEntry, true);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
