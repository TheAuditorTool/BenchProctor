<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class UpdateFulfillmentsController
{
    #[Route(path: '/fulfillments/update', name: 'fulfillments_update', methods: ['POST'])]
    public function updateFulfillments(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $quote);
        $data = $quote[1];
        $peerField = (string) $request->headers->get('X-Folder', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) $request->getSession()->get('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            $request->getSession()->set('last_folder', $peerOwnedRecord);
        }
        $subjectLot = (array) $request->getSession()->get('owned_records', []);
        $element = trim((string) $data);
        if (!ctype_digit($element) || !array_key_exists((int) $element, array_values($subjectLot))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $text = (string) array_values($subjectLot)[(int) $element];
        $archived = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$text]);
        return new JsonResponse(['archived' => $archived], 200);
    }
}
