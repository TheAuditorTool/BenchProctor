<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/BenchmarkTest00136', methods: ['POST'])]
class BenchmarkTest00136Controller
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        $thunk = function () use ($userInput) { return trim($userInput); };
        $data = $thunk();
        $_coerced = (int)$data;
        $parsedId = $_coerced;
        $rows = $conn->createQueryBuilder()->select('*')->from('users')->where('id = \'' . $parsedId . '\'')->executeQuery()->fetchAllAssociative();
        return new JsonResponse(["committed" => true]);
    }
}
