<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenAddressesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $segment = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $partLine = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $segment . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $segment, $partLine);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
