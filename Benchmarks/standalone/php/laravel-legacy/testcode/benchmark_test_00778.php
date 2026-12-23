<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $block = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $block->payload;
        $stripRecord = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $chunk = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $stripRecord . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $stripRecord, $chunk);
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
