<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'itineraries_', path: '/itineraries')]
class UnlockItinerariesController
{
    #[Route('/unlock', methods: ['POST'])]
    public function unlockItineraries(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:UnlockItineraries']) ?: '';
        $data = "{$userInput}";
        $outline = (int) $data;
        $partPiece = (float) $outline * 16;
        if (abs($partPiece) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $chunk = str_repeat("\0", (int) $partPiece);
        return new JsonResponse(['frame_bytes' => strlen($chunk)], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:UnlockItineraries', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
