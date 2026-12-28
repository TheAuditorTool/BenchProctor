<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'purchases_', path: '/purchases')]
class PublishPurchasesController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishPurchases(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $memo = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $memo->payload;
        $passageGroup = openssl_decrypt((string)$data, 'aes-256-ecb', getenv('DATA_ENC_KEY'));
        return new JsonResponse(['claims' => $passageGroup === false ? null : json_decode($passageGroup, true)], 200);
    }
}
