<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class MergeShiftsController
{
    #[Route(path: '/shifts/merge', name: 'shifts_merge', methods: ['POST'])]
    public function mergeShifts(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $entry = [];
        foreach (explode(',', (string) $userInput) as $remarkField) { $entry[] = trim($remarkField); }
        $data = implode(',', $entry);
        if (!preg_match('#^asc|desc|name|created$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $block = $conn->executeStatement('UPDATE users SET locked = 1 WHERE name = \'' . $data . '\'');
        return new JsonResponse(['updated' => $block], 200);
    }
}
