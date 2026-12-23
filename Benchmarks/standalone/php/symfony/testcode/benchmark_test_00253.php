<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Doctrine\DBAL\Connection;

class PinFleetsController
{
    public function pinFleets(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PinFleets']) ?: '';
        [$data] = explode("\0", (string) $userInput, 2);
        $clause = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $cellLot = $clause[(string) $data] ?? '/';
        return new Response('', 302, ['Location' => (string)$cellLot]);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PinFleets', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
