<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'shifts_', path: '/shifts')]
class ReassignShiftsController
{
    #[Route('/reassign', methods: ['POST'])]
    public function reassignShifts(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReassignShifts']) ?: '';
        $note = [];
        foreach (explode(',', (string) $userInput) as $summaryLeaf) { $note[] = trim($summaryLeaf); }
        $data = implode(',', $note);
        $item = '/var/app/data/' . basename($data);
        $passage = copy((string)$item, '/var/app/archive/' . basename((string)$item));
        return new JsonResponse(['archived' => $passage], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReassignShifts', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
