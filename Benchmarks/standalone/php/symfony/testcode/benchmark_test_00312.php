<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class PrioritizeChannelsController
{
    #[Route(path: '/channels/prioritize', name: 'channels_prioritize', methods: ['POST'])]
    public function prioritizeChannels(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $notice = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = \'' . $userInput . '\'');
        return new JsonResponse(['updated' => $notice], 200);
    }
}
