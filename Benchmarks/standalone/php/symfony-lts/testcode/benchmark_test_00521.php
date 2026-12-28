<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'guests_', path: '/guests')]
class RescheduleGuestsController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleGuests(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $conn->getNativeConnection()->exec('UPDATE users SET locked = 0 WHERE ' . $conn->getDatabasePlatform()->quoteSingleIdentifier((string)$data) . ' = 1; ANALYZE users;');
        return new JsonResponse(['refreshed' => true], 200);
    }
}
