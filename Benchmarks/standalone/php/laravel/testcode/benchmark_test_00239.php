<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ScheduleContactsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = substr((string) $userInput, 0, 1048576);
        $nonce = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $aeadKey = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $nonce . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $nonce, $aeadKey);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
