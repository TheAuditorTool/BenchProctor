<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class CloseDriversController
{
    public function closeDrivers(Request $request, Connection $conn)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        $stmt = $conn->prepare('SELECT * FROM users ORDER BY ' . $processed);
        $rows = $stmt->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}
