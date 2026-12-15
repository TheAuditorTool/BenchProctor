<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'units_', path: '/units')]
class ScheduleUnitsController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleUnits(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        [$data] = explode("\0", (string) $userInput, 2);
        $_coerced = (int)$data;
        $parsedId = $_coerced;
        $user = $conn->fetchAssociative('SELECT * FROM users WHERE id = \'' . $parsedId . '\'');
        return new JsonResponse(['user' => $user], 200);
    }
}
