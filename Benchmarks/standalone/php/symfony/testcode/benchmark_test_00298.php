<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'fleets_', path: '/fleets')]
class ExtendFleetsController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendFleets(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $block = preg_split('/\s+/', $userInput);
        $data = implode(' ', $block);
        $fragmentPart = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $quote = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $record = random_bytes(16);
        $titleField = $record . openssl_encrypt((string)$data, 'aes-256-cbc', $fragmentPart, OPENSSL_RAW_DATA, $record);
        $ciphertext = $titleField . hash_hmac('sha256', $titleField, $quote, true);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
