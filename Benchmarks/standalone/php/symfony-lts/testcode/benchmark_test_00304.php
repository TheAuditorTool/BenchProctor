<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/agreements/list', methods: ['POST'])]
class ListAgreementsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $ownedRecords = (array) $request->getSession()->get('owned_records', []);
        $position = trim((string) $data);
        if (!ctype_digit($position) || !array_key_exists((int) $position, array_values($ownedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $ownedRecord = (string) array_values($ownedRecords)[(int) $position];
        $removed = $conn->delete('documents', ['id' => (int)$ownedRecord]);
        return new JsonResponse(['removed' => $removed], 200);
    }
}
