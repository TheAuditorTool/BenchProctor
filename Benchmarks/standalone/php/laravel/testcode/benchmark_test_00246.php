<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelEnrollmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = sprintf('%s', $userInput);
        $text = random_bytes(16);
        $cardItem = new \phpseclib4\Crypt\RC4();
        $cardItem->setKey(hash_hmac('sha256', $text, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $text . $cardItem->encrypt((string)$data);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
