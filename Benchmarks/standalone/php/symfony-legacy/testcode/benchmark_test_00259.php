<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'deposits_', path: '/deposits')]
class BatchDepositsController
{
    #[Route('/batch', methods: ['POST'])]
    public function batchDeposits(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $user = $conn->fetchAssociative('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return new JsonResponse(['user' => $user], 200);
    }
}
