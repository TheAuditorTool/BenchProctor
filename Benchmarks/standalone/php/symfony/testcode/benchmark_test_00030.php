<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReviewTermsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $nonce = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $aeadKey = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $nonce . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $nonce, $aeadKey);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
