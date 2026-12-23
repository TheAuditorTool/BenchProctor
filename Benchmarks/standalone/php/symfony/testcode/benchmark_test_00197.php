<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'shifts_', path: '/shifts')]
class MergeShiftsController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergeShifts(Request $request, Connection $conn)
    {
        $userInput = $request->query->get('id', '');
        $caption = ['value' => $userInput];
        $data = $caption['value'] ?? '';
        mt_srand(ctype_digit((string)$data) ? (int)$data : 42);
        $token = mt_rand();
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
