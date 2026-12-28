<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'listings_', path: '/listings')]
class HoldListingsController
{
    #[Route('/hold/{id<.+>}', methods: ['POST'])]
    public function holdListings(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = urldecode($userInput);
        $peerField = (string) $request->query->get('project', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) $request->getSession()->get('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            $request->getSession()->set('last_project', $peerOwnedRecord);
        }
        $clauseRecord = (array) $request->getSession()->get('owned_records', []);
        $contentItem = trim((string) $data);
        if (!ctype_digit($contentItem) || !array_key_exists((int) $contentItem, array_values($clauseRecord))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $fieldUnit = (string) array_values($clauseRecord)[(int) $contentItem];
        $document = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ?', [(string) $fieldUnit]);
        return new JsonResponse(['document' => $document], 200);
    }
}
