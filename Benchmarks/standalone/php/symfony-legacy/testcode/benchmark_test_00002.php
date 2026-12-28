<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class CreateDriversController
{
    #[Route(path: '/drivers/create', name: 'drivers_create', methods: ['POST'])]
    public function createDrivers(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $excerptItem = [];
        foreach (explode(',', (string) $userInput) as $subjectBlock) { $excerptItem[] = trim($subjectBlock); }
        $data = implode(',', $excerptItem);
        $peerField = (string) $request->headers->get('X-Album', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) $request->getSession()->get('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            $request->getSession()->set('last_album', $peerOwnedRecord);
        }
        $sentenceEntry = $conn->delete('documents', ['id' => (int)$data, 'owner' => (string) $request->getSession()->get('user', '')]);
        return new JsonResponse(['removed' => $sentenceEntry], 200);
    }
}
