<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'terms_', path: '/terms')]
class DetailTermsController
{
    #[Route('/detail', methods: ['POST'])]
    public function detailTerms(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $encKey = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $macKey = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $iv = random_bytes(16);
        $sealedBody = $iv . openssl_encrypt((string)$data, 'aes-256-cbc', $encKey, OPENSSL_RAW_DATA, $iv);
        $ciphertext = $sealedBody . hash_hmac('sha256', $sealedBody, $macKey, true);
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}
