<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class ReopenReceiptsController
{
    #[Route(path: '/receipts/reopen/{id<.+>}', name: 'receipts_reopen', methods: ['POST'])]
    public function reopenReceipts(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = array_values(array_filter([$userInput, null], fn ($snapshot) => $snapshot !== null))[0];
        $token = bin2hex(file_get_contents('/dev/urandom', false, null, 0, 16));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
