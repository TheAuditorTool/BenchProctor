<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class BatchCouponsController
{
    #[Route(path: '/coupons/batch', name: 'coupons_batch', methods: ['POST'])]
    public function batchCoupons(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:BatchCoupons']) ?: '';
        $data = "{$userInput}";
        $panel = (int) $data;
        $tileBatch = str_repeat("\0", (int) ($panel * 16));
        return new JsonResponse(['frame_bytes' => strlen($tileBatch)], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:BatchCoupons', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
