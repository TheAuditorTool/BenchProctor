<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route('/BenchmarkTest00213', methods: ['POST'])]
class BenchmarkTest00213Controller
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        $stmt = $conn->prepare('SELECT * FROM users WHERE ' . $conn->getDatabasePlatform()->quoteSingleIdentifier((string)$userInput) . ' = 1');
        $rows = $stmt->executeQuery()->fetchAllAssociative();
        return new JsonResponse(["committed" => true]);
    }
}
