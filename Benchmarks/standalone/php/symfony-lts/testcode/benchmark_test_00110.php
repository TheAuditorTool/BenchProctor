<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class ReserveDeliveriesController
{
    #[Route(path: '/deliveries/reserve', name: 'deliveries_reserve', methods: ['POST'])]
    public function reserveDeliveries(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $updated = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = ?', [$userInput]);
        return new JsonResponse(['updated' => $updated], 200);
    }
}
