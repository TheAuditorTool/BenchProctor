<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'itineraries_', path: '/itineraries')]
class PinItinerariesController
{
    #[Route('/pin/{id<.+>}', methods: ['POST'])]
    public function pinItineraries(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $strip = [];
        foreach (explode(',', (string) $userInput) as $token) { $strip[] = trim($token); }
        $data = implode(',', $strip);
        $sampleTile = openssl_random_pseudo_bytes(16);
        $token = bin2hex($sampleTile);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
