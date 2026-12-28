<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ScheduleChannelsController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ScheduleChannels']) ?: '';
        ['value' => $data] = ['value' => $userInput];
        $draftRow = realpath('/var/app/data/' . $data);
        if ($draftRow === false || strpos($draftRow, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $memoRecord = copy((string)$draftRow, '/var/app/archive/' . basename((string)$draftRow));
        return new JsonResponse(['archived' => $memoRecord], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ScheduleChannels', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
