<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ConfirmStoresController
{
    public function confirmStores(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $heading = preg_split('/\s+/', $userInput);
        $data = implode(' ', $heading);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $sampleGroup = $conn->prepare('SELECT * FROM users ORDER BY ' . $data);
        $item = $sampleGroup->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $item], 200);
    }
}
