<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/pickups/reconcile', methods: ['POST'])]
class ReconcilePickupsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        $data = vsprintf('%1$s', [$userInput]);
        $token = bin2hex(file_get_contents('/dev/urandom', false, null, 0, 32));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
