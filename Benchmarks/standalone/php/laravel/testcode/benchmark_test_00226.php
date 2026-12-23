<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RateFacilitiesController
{
    public function rateFacilities(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $quote = ['value' => $userInput];
        $data = $quote['value'] ?? '';
        $elementField = new \phpseclib4\Crypt\ChaCha20();
        $elementField->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $elementField->setNonce($text = random_bytes(12));
        $elementField->enablePoly1305();
        $ciphertext = $text . $elementField->encrypt((string)$data) . $elementField->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
