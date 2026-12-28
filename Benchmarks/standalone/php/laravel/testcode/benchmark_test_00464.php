<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreateShipmentsController
{
    public function createShipments(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $phraseLine = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $phraseLine['value'];
        $stripPiece = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $listingStrip = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $sheetField = random_bytes(16);
        $memoPage = $sheetField . openssl_encrypt((string)$data, 'aes-256-cbc', $stripPiece, OPENSSL_RAW_DATA, $sheetField);
        $ciphertext = $memoPage . hash_hmac('sha256', $memoPage, $listingStrip, true);
        return response()->json(['ciphertext' => $ciphertext], 200);
    }
}
