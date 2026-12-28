<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class RescheduleRatingsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $part = [];
        foreach (explode(',', (string) $userInput) as $textPage) { $part[] = trim($textPage); }
        $data = implode(',', $part);
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $conn->getNativeConnection()->exec('UPDATE users SET locked = 0 WHERE name = \'' . (string)$data . '\'; ANALYZE users;');
        return new JsonResponse(['refreshed' => true], 200);
    }
}
