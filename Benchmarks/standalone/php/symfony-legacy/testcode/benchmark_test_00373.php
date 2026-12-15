<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'dispatches_', path: '/dispatches')]
class PlanDispatchesController
{
    #[Route('/plan', methods: ['POST'])]
    public function planDispatches(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        [$data] = explode("\0", (string) $userInput, 2);
        $token = (string) (int) (lcg_value() * 1000000000000);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
