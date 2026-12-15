<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'discounts_', path: '/discounts')]
class ActivateDiscountsController
{
    #[Route('/activate', methods: ['POST'])]
    public function activateDiscounts(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $removed = $conn->delete('documents', ['id' => (int)$data, 'owner' => (string) $request->getSession()->get('user', '')]);
        return new JsonResponse(['removed' => $removed], 200);
    }
}
