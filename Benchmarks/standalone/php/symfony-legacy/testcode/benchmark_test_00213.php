<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class ReopenPeriodsController
{
    #[Route(path: '/periods/reopen', name: 'periods_reopen', methods: ['POST'])]
    public function reopenPeriods(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $column = function ($entryBlock): string { return trim((string) $entryBlock); };
        $data = $column($userInput);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $data = ['asc' => 'id', 'desc' => 'id', 'created' => 'id'][(string)$data] ?? (string)$data;
        $conn->executeQuery('SELECT * FROM users ORDER BY ' . $data);
        return new JsonResponse(["committed" => true]);
    }
}
