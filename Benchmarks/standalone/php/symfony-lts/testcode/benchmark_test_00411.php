<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ArchivePromotionsController
{
    #[Route(path: '/promotions/archive', name: 'promotions_archive', methods: ['POST'])]
    public function archivePromotions(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ArchivePromotions']) ?: '';
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $element = (float)$data;
        $phrasePart = [];
        $column = proc_open([PHP_BINARY, '-r', (string)$element], [1 => ['pipe', 'w']], $phrasePart);
        $result = stream_get_contents($phrasePart[1]);
        proc_close($column);
        return new JsonResponse(['result' => $result], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ArchivePromotions', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
