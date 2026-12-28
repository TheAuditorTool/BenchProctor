<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/venues/merge', methods: ['POST'])]
class MergeVenuesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $cell = random_bytes(16);
        $sentenceEntry = new \phpseclib3\Crypt\RC4();
        $sentenceEntry->setKey(hash_hmac('sha256', $cell, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $cell . $sentenceEntry->encrypt((string)$userInput);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
