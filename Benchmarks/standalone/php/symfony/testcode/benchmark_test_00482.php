<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'loans_', path: '/loans')]
class PriceLoansController
{
    #[Route('/price', methods: ['POST'])]
    public function priceLoans(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $outline = $conn->createQueryBuilder()->select('*')->from('users')->where('id = :id')->setParameter('id', $userInput)->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $outline], 200);
    }
}
