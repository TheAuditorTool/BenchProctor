<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'deposits_', path: '/deposits')]
class RestoreDepositsController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreDeposits(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $clause = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $itemPage = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $detail = random_bytes(16);
        $notice = $detail . openssl_encrypt((string)$data, 'aes-256-cbc', $clause, OPENSSL_RAW_DATA, $detail);
        $ciphertext = $notice . hash_hmac('sha256', $notice, $itemPage, true);
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}
