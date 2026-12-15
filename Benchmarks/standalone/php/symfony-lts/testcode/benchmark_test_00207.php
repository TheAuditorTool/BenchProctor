<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ActivateTeamsController
{
    #[Route(path: '/teams/activate', name: 'teams_activate', methods: ['POST'])]
    public function activateTeams(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = "{$userInput}";
        $user = $conn->fetchAssociative('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return new JsonResponse(['user' => $user], 200);
    }
}
