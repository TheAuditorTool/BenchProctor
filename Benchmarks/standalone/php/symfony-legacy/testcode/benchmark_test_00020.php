<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'batches_', path: '/batches')]
class SuspendBatchesController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendBatches(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = sprintf('%s', $userInput);
        $conn->executeQuery('SELECT * FROM users WHERE id = ?', [$data]);
        return new JsonResponse(["committed" => true]);
    }
}
