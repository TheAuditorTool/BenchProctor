<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ExtendCustomersController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ExtendCustomers']) ?: '';
        $record = ['value' => $userInput];
        $data = $record['value'] ?? '';
        $fieldPiece = '/var/app/data/' . (string)$data;
        if (!is_file($fieldPiece) || !is_readable($fieldPiece)) { return new JsonResponse(['error' => 'not found'], 404); }
        $fragment = fopen($fieldPiece, 'rb');
        $content = (string) stream_get_contents($fragment, 65536);
        fclose($fragment);
        return new JsonResponse(['content' => $content], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ExtendCustomers', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
