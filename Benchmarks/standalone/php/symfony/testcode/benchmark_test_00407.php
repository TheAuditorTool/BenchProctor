<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class RankVehiclesController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RankVehicles']) ?: '';
        $data = substr((string) $userInput, 0, 1048576);
        $captionStrip = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $listingCard = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $captionStrip . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $captionStrip, $listingCard);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RankVehicles', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
