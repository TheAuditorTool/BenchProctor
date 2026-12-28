<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'teams_', path: '/teams')]
class BatchTeamsController
{
    #[Route('/batch', methods: ['POST'])]
    public function batchTeams(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        $entry = function ($passageLine): string { return trim((string) $passageLine); };
        $data = $entry($userInput);
        $content = file_get_contents('/dev/urandom', false, null, 0, 16);
        $token = bin2hex($content);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
