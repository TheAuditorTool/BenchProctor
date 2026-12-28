<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ApproveRefundsController
{
    #[Route(path: '/refunds/approve', name: 'refunds_approve', methods: ['POST'])]
    public function approveRefunds(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = (!empty($userInput)) ? $userInput : '';
        $strip = $conn->prepare('SELECT * FROM users WHERE id = ?');
        $strip->bindValue(1, $data);
        $rows = $strip->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}
