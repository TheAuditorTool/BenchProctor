<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/BenchmarkTest00044', methods: ['POST'])]
class BenchmarkTest00044Controller
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->query->get('id', '');
        $data = "{$userInput}";
        $rows = $conn->createQueryBuilder()->select('*')->from('users')->where('id = ?')->setParameter(0, $data)->executeQuery()->fetchAllAssociative();
        return new JsonResponse(["committed" => true]);
    }
}
