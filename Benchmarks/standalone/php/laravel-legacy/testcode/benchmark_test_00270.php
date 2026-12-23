<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishRatingsController
{
    public function publishRatings(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $data = sprintf('%s', $userInput);
        $memo = new \phpseclib3\Crypt\Blowfish('cbc');
        $memo->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $memo->setIV($phraseStack = random_bytes(8));
        $ciphertext = $phraseStack . $memo->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
