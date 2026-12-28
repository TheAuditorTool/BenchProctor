<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class ReviewAddressesController
{
    #[Route(path: '/addresses/review', name: 'addresses_review', methods: ['POST'])]
    public function reviewAddresses(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = base64_decode($userInput);
        if (!preg_match('#^[\\w\\s\'.-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $row = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return new JsonResponse(['updated' => $row], 200);
    }
}
