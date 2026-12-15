<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class SplitRegistrationsController
{
    #[Route(path: '/registrations/split', name: 'registrations_split', methods: ['POST'])]
    public function splitRegistrations(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $nonce = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $aeadKey = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $nonce . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $nonce, $aeadKey);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
