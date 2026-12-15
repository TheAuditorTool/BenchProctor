<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/units/estimate', methods: ['POST'])]
class EstimateUnitsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $removed = $conn->delete('documents', ['id' => (int)$data, 'owner' => (string) $request->getSession()->get('user', '')]);
        return new JsonResponse(['removed' => $removed], 200);
    }
}
