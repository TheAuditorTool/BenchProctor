<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class TransferSuppliersController
{
    #[Route(path: '/suppliers/transfer', name: 'suppliers_transfer', methods: ['POST'])]
    public function transferSuppliers(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $segment = preg_split('/\s+/', $userInput);
        $data = implode(' ', $segment);
        $cardTile = (new \Random\Randomizer(new \Random\Engine\Secure()))->getBytes(16);
        $token = bin2hex($cardTile);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
