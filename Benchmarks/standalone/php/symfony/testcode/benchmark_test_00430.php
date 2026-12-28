<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class SubmitBranchesController
{
    #[Route(path: '/branches/submit', name: 'branches_submit', methods: ['POST'])]
    public function submitBranches(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = (!empty($userInput)) ? $userInput : '';
        $strip = $conn->prepare('SELECT * FROM users WHERE id = \'' . $data . '\'');
        $rows = $strip->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}
