<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'fleets_', path: '/fleets')]
class CancelFleetsController
{
    #[Route('/cancel', methods: ['POST'])]
    public function cancelFleets(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $notice): string => strtoupper($notice[0]), (string) $userInput);
        $chunkStack = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $captionLine = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $chunkStack . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $chunkStack, $captionLine);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
