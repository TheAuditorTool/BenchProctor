<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/terms/cancel', methods: ['POST'])]
class CancelTermsController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:CancelTerms']) ?: '';
        $data = substr((string) $userInput, 0, 1048576);
        $block = new \phpseclib4\Crypt\Blowfish('cbc');
        $block->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $block->setIV($listingStack = random_bytes(8));
        $ciphertext = $listingStack . $block->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:CancelTerms', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
