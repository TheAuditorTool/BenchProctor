<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/warehouses/list', methods: ['POST'])]
class ListWarehousesController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        $sample = function ($pageLot): string { return trim((string) $pageLot); };
        $data = $sample($userInput);
        $caption = (array) $request->getSession()->get('owned_records', []);
        $sectionItem = trim((string) $data);
        if (!ctype_digit($sectionItem) || !array_key_exists((int) $sectionItem, array_values($caption))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $portionExtent = (string) array_values($caption)[(int) $sectionItem];
        $archived = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$portionExtent]);
        return new JsonResponse(['archived' => $archived], 200);
    }
}
