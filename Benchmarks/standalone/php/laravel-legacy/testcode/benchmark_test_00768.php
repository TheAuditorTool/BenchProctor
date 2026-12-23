<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishPurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $chunk = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $chunkPiece = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $sheet = random_bytes(16);
        $caption = $sheet . openssl_encrypt((string)$data, 'aes-256-cbc', $chunk, OPENSSL_RAW_DATA, $sheet);
        $ciphertext = $caption . hash_hmac('sha256', $caption, $chunkPiece, true);
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}
