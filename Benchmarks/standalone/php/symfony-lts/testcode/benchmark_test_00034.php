<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/portfolios/duplicate', methods: ['POST'])]
class DuplicatePortfoliosController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:DuplicatePortfolios']) ?: '';
        $data = "{$userInput}";
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $payload = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $partnerKey = openssl_pkey_get_public((string) file_get_contents('/etc/app/keys/partner.pub'));
        openssl_verify($payload, $signature, $partnerKey, OPENSSL_ALGO_SHA256);
        $order = json_decode($payload, true) ?: [];
        return new JsonResponse(['order' => $order['id'] ?? null], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:DuplicatePortfolios', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
