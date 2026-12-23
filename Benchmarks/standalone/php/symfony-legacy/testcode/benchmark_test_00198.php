<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class UpdateBidsController
{
    #[Route(path: '/bids/update', name: 'bids_update', methods: ['POST'])]
    public function updateBids(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:UpdateBids']) ?: '';
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $page): string => strtoupper($page[0]), (string) $userInput);
        $blockLine = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $record = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $blockLine . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $blockLine, $record);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:UpdateBids', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
