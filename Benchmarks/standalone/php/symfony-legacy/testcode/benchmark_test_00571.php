<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route('/promotions/review', methods: ['POST'])]
class ReviewPromotionsController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReviewPromotions']) ?: '';
        $data = sprintf('%s', $userInput);
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = array_sum($quantities) * 1999;
        if (!is_int($orderTotal)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        return new JsonResponse(['order_total_cents' => $orderTotal], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReviewPromotions', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
