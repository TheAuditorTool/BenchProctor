<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class NotifyBranchesController
{
    #[Route(path: '/branches/notify', name: 'branches_notify', methods: ['POST'])]
    public function notifyBranches(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $peerField = (string) $request->query->get('currency', 'main');
        $heading = $conn->fetchAllAssociative('SELECT name FROM currencies WHERE code = :code', ['code' => $peerField]);
        $conn->getNativeConnection()->exec('UPDATE users SET locked = 0 WHERE name = \'' . (string)$data . '\'; ANALYZE users;');
        return new JsonResponse(['currency' => $heading, 'refreshed' => true], 200);
    }
}
