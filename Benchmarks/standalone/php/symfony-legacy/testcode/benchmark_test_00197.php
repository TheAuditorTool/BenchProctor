<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class ReviewFacilitiesController
{
    #[Route(path: '/facilities/review/{id<.+>}', name: 'facilities_review', methods: ['POST'])]
    public function reviewFacilities(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $tile = [];
        foreach (explode(',', (string) $userInput) as $token) { $tile[] = trim($token); }
        $data = implode(',', $tile);
        $token = (string) (int) (lcg_value() * 1000000000000);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
