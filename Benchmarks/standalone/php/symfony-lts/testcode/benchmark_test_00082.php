<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'prices_', path: '/prices')]
class RatePricesController
{
    #[Route('/rate', methods: ['POST'])]
    public function ratePrices(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        preg_match('/\A(.*)\z/s', (string) $userInput, $sample);
        $data = $sample[1];
        $blockTile = base64_decode((string)$data, true) ?: '';
        $claims = openssl_decrypt(substr($blockTile, 28), 'aes-256-gcm', getenv('DATA_ENC_KEY'), OPENSSL_RAW_DATA, substr($blockTile, 0, 12), substr($blockTile, 12, 16));
        return new JsonResponse(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
