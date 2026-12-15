<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/benefits/merge', methods: ['POST'])]
class MergeBenefitsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->query->get('id', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        if ($request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $archived = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$data]);
        return new JsonResponse(['archived' => $archived], 200);
    }
}
