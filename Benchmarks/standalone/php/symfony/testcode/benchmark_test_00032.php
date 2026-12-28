<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class RateLeasesController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RateLeases']) ?: '';
        $data = substr((string) $userInput, 0, 1048576);
        $quote = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $detailColumn = $quote !== false && fwrite($quote, 'export.ready:1|c') !== false;
        return new JsonResponse(['sent' => $detailColumn], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RateLeases', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
