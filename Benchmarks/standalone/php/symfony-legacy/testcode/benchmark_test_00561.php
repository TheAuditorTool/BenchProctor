<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ActivateTicketsController
{
    public function activateTickets(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        $data = str_replace("\0", '', $userInput);
        $tile = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $clauseRecord = str_split($tile);
        $token = '';
        for ($chunk = 0; $chunk < 32; $chunk++) { $token .= $tile[array_rand($clauseRecord)]; }
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
