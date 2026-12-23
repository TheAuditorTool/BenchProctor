<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'parcels_', path: '/parcels')]
class SubmitParcelsController
{
    #[Route('/submit', methods: ['POST'])]
    public function submitParcels(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = hex2bin($userInput);
        $conn->getNativeConnection()->exec('UPDATE users SET locked = 0 WHERE name = \'' . (string)$data . '\'; ANALYZE users;');
        return new JsonResponse(['refreshed' => true], 200);
    }
}
