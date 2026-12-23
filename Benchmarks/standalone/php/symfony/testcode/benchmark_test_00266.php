<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'trainings_', path: '/trainings')]
class HoldTrainingsController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdTrainings(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $peerField = (string) $request->query->get('currency', 'main');
        $note = $conn->fetchAllAssociative('SELECT name FROM currencies WHERE code = :code', ['code' => $peerField]);
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $conn->getNativeConnection()->exec('UPDATE users SET locked = 0 WHERE name = \'' . (string)$data . '\'; ANALYZE users;');
        return new JsonResponse(['currency' => $note, 'refreshed' => true], 200);
    }
}
