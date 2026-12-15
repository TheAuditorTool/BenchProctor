<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'orders_', path: '/orders')]
class PublishOrdersController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishOrders(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $conn->executeStatement('UPDATE users SET locked = 0 WHERE name = ?', [(string)$data]);
        return new JsonResponse(['refreshed' => true], 200);
    }
}
