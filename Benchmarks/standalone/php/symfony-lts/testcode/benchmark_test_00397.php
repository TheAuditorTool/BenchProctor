<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ExtendRewardsController
{
    public function extendRewards(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ExtendRewards']) ?: '';
        $data = sprintf('%s', $userInput);
        $cell = (string)$data;
        if (strlen($cell) > 0 && in_array($cell[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $cell = "'" . $cell;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $cell) . '",data' . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ExtendRewards', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
