<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/prices/transfer', methods: ['POST'])]
class TransferPricesController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $element = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $element->payload;
        $memoBlock = openssl_decrypt((string)$data, 'aes-256-ecb', getenv('DATA_ENC_KEY'));
        return new JsonResponse(['claims' => $memoBlock === false ? null : json_decode($memoBlock, true)], 200);
    }
}
