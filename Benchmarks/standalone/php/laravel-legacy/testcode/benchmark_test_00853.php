<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendRegistrationsController
{
    public function extendRegistrations(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $chunk = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $segmentPiece = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $excerpt = random_bytes(16);
        $sheet = $excerpt . openssl_encrypt((string)$data, 'aes-256-cbc', $chunk, OPENSSL_RAW_DATA, $excerpt);
        $ciphertext = $sheet . hash_hmac('sha256', $sheet, $segmentPiece, true);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
