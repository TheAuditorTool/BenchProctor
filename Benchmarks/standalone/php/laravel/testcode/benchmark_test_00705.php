<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ShowVisitsController
{
    public function showVisits(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $text = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $portionSheet = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $text . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $text, $portionSheet);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
