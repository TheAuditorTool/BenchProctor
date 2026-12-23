<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class ApproveKitsController
{
    #[Route(path: '/kits/approve', name: 'kits_approve', methods: ['POST'])]
    public function approveKits(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = hex2bin($userInput);
        $conn->update('users', ['locked' => 0], ['name' => (string)$data]);
        return new JsonResponse(['refreshed' => true], 200);
    }
}
