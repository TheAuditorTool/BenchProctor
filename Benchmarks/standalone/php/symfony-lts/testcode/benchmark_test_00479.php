<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class RescheduleVehiclesController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RescheduleVehicles']) ?: '';
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $chunk): string => strtoupper($chunk[0]), (string) $userInput);
        $tileEntry = max(0, min((int)$data, 1048576));
        $quote = (int) $tileEntry;
        $outline = (int) ($quote + 1);
        return new JsonResponse(['allocated' => $outline], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RescheduleVehicles', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
