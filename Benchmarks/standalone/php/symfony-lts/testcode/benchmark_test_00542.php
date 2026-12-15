<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'estimates_', path: '/estimates')]
class PlanEstimatesController
{
    #[Route('/plan', methods: ['POST'])]
    public function planEstimates(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $nonce = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $aeadKey = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $nonce . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $nonce, $aeadKey);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
