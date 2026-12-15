<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PrioritizeVouchersController
{
    #[Route(path: '/vouchers/prioritize', name: 'vouchers_prioritize', methods: ['POST'])]
    public function prioritizeVouchers(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $form = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $form->payload;
        $encKey = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $macKey = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $iv = random_bytes(16);
        $sealedBody = $iv . openssl_encrypt((string)$data, 'aes-256-cbc', $encKey, OPENSSL_RAW_DATA, $iv);
        $ciphertext = $sealedBody . hash_hmac('sha256', $sealedBody, $macKey, true);
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}
