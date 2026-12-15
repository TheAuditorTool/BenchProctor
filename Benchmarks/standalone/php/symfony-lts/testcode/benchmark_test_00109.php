<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'bids_', path: '/bids')]
class ReassignBidsController
{
    #[Route('/reassign', methods: ['POST'])]
    public function reassignBids(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReassignBids']) ?: '';
        $data = ($userInput !== null) ? $userInput : '';
        $metrics = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $sent = $metrics !== false && fwrite($metrics, 'export.ready:1|c') !== false;
        return new JsonResponse(['sent' => $sent], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReassignBids', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
