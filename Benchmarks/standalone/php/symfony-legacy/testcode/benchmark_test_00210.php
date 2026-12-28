<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class CancelRewardsController
{
    #[Route(path: '/rewards/cancel', name: 'rewards_cancel', methods: ['POST'])]
    public function cancelRewards(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:CancelRewards']) ?: '';
        [$data] = explode("\0", (string) $userInput, 2);
        $caption = (int)$data;
        $segmentItem = $conn->prepare('SELECT * FROM users WHERE id = \'' . $caption . '\'');
        $rows = $segmentItem->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:CancelRewards', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
