<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ReassignEventsController
{
    #[Route(path: '/events/reassign/{id<.+>}', name: 'events_reassign', methods: ['POST'])]
    public function reassignEvents(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $detail = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $detail['value'];
        $draftPanel = (new \Random\Randomizer(new \Random\Engine\Secure()))->getBytes(16);
        $token = bin2hex($draftPanel);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
