<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class RescheduleStoresController
{
    #[Route(path: '/stores/reschedule', name: 'stores_reschedule', methods: ['POST'])]
    public function rescheduleStores(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('view', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $block = $conn->fetchAssociative('SELECT * FROM users WHERE id = :id', ['id' => $data]);
        return new JsonResponse(['view' => $peerField, 'user' => $block], 200);
    }
}
