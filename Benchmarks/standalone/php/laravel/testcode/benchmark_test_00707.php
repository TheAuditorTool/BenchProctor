<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergeDepositsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $heading = explode(',', $userInput);
        $data = implode(' ', $heading);
        $postingSheet = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $text = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $postingSheet . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $postingSheet, $text);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
