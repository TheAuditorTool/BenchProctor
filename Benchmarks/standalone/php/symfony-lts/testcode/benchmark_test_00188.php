<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'events_', path: '/events')]
class CancelEventsController
{
    #[Route('/cancel', methods: ['POST'])]
    public function cancelEvents(Request $request, Connection $conn)
    {
        $userInput = $request->query->get('id', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $token = (string) (int) (lcg_value() * 1000000000000);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
