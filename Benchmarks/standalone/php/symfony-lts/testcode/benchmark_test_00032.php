<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ActivateFacilitiesController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ActivateFacilities']) ?: '';
        $tile = ['value' => $userInput];
        $data = $tile['value'] ?? '';
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $sampleStrip = '/var/app/data/' . $data;
        $record = (string)$sampleStrip;
        if (!is_file($record) || !is_readable($record)) { return new JsonResponse(['error' => 'not found'], 404); }
        $column = fopen($record, 'rb');
        $content = (string) stream_get_contents($column, 65536);
        fclose($column);
        return new JsonResponse(['content' => $content], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ActivateFacilities', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
