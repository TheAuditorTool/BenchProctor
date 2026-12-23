<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'bids_', path: '/bids')]
class DetailBidsController
{
    #[Route('/detail', methods: ['POST'])]
    public function detailBids(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $extent = ['value' => $userInput];
        $data = $extent['value'] ?? '';
        $columnTile = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $record = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $columnTile . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $columnTile, $record);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
