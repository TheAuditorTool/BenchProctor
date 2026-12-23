<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/visits/rate', methods: ['POST'])]
class RateVisitsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('folder', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) $request->getSession()->get('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            $request->getSession()->set('last_folder', $peerOwnedRecord);
        }
        if ($request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $snapshot = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['removed' => $snapshot], 200);
    }
}
