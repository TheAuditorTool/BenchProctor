<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class SubmitAddressesController
{
    #[Route(path: '/addresses/submit', name: 'addresses_submit', methods: ['POST'])]
    public function submitAddresses(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $rows = $conn->createQueryBuilder()->select('*')->from('users')->where('id = ?')->setParameter(0, $data)->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}
