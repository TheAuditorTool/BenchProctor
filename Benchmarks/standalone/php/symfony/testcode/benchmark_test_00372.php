<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/lessons/rank', methods: ['POST'])]
class RankLessonsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $panel = [];
        foreach (explode(',', (string) $userInput) as $passageRecord) { $panel[] = trim($passageRecord); }
        $data = implode(',', $panel);
        $peerField = (string) $request->headers->get('X-Region', 'north');
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $snapshot = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return new JsonResponse(['region' => $peerField, 'updated' => $snapshot], 200);
    }
}
