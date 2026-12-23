<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class TrackWorkordersController
{
    #[Route(path: '/workorders/track', name: 'workorders_track', methods: ['POST'])]
    public function trackWorkorders(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $entry = [];
        foreach (explode(',', (string) $userInput) as $sentenceTile) { $entry[] = trim($sentenceTile); }
        $data = implode(',', $entry);
        $piece = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = ?', [$data]);
        return new JsonResponse(['updated' => $piece], 200);
    }
}
