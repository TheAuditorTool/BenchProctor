<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'itineraries_', path: '/itineraries')]
class RescheduleItinerariesController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleItineraries(Request $request, Connection $conn)
    {
        $userInput = $request->query->get('id', '');
        $data = (!empty($userInput)) ? $userInput : '';
        mt_srand(ctype_digit((string)$data) ? (int)$data : 42);
        $token = mt_rand();
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
