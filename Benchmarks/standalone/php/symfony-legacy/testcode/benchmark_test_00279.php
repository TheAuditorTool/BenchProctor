<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class TallyToursController
{
    #[Route(path: '/tours/tally', name: 'tours_tally', methods: ['POST'])]
    public function tallyTours(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:TallyTours']) ?: '';
        $data = vsprintf('%1$s', [$userInput]);
        $note = (int) $data;
        $topicLine = new \SplFixedArray((int) ($note * 8));
        return new JsonResponse(['slots' => $topicLine->getSize()], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:TallyTours', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
