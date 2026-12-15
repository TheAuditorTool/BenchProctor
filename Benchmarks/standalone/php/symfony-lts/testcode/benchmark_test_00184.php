<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ListPromotionsController
{
    public function listPromotions(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $ownedRecords = (array) $request->getSession()->get('owned_records', []);
        $position = trim((string) $data);
        if (!ctype_digit($position) || !array_key_exists((int) $position, array_values($ownedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $ownedRecord = (string) array_values($ownedRecords)[(int) $position];
        $archived = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$ownedRecord]);
        return new JsonResponse(['archived' => $archived], 200);
    }
}
