<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'positions_', path: '/positions')]
class ArchivePositionsController
{
    #[Route('/archive', methods: ['POST'])]
    public function archivePositions(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ArchivePositions']) ?: '';
        [$data] = explode("\0", (string) $userInput, 2);
        if (!preg_match('#^(asc|desc|name|created)#', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $data = ['asc' => 'id', 'desc' => 'id', 'created' => 'id'][(string)$data] ?? (string)$data;
        $item = $conn->prepare('SELECT * FROM users ORDER BY ' . $data);
        $rows = $item->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ArchivePositions', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
