<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ApproveWarehousesController
{
    #[Route(path: '/warehouses/approve', name: 'warehouses_approve', methods: ['POST'])]
    public function approveWarehouses(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $phrase = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $cardPage = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $phrase . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $phrase, $cardPage);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
