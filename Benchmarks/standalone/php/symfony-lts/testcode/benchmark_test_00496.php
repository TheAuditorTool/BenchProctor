<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/contacts/list', methods: ['POST'])]
class ListContactsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $tile = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $summaryStack = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $sentence = random_bytes(16);
        $portionExtent = $sentence . openssl_encrypt((string)$data, 'aes-256-cbc', $tile, OPENSSL_RAW_DATA, $sentence);
        $ciphertext = $portionExtent . hash_hmac('sha256', $portionExtent, $summaryStack, true);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
