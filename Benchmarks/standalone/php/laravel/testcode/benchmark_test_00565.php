<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeCartsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $quote = function ($textRow): string { return trim((string) $textRow); };
        $data = $quote($userInput);
        $heading = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $segment = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $iv = random_bytes(16);
        $content = $iv . openssl_encrypt((string)$data, 'aes-256-cbc', $heading, OPENSSL_RAW_DATA, $iv);
        $ciphertext = $content . hash_hmac('sha256', $content, $segment, true);
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}
