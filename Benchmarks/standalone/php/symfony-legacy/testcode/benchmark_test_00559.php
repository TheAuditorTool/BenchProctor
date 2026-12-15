<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'rosters_', path: '/rosters')]
class RankRostersController
{
    #[Route('/rank', methods: ['POST'])]
    public function rankRosters(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $archived = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$data]);
        return new JsonResponse(['archived' => $archived], 200);
    }
}
