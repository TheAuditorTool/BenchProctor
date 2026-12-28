<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

#[Route('/transfers/create', methods: ['POST'])]
class CreateTransfersController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Project', '');
        if ($peerField !== '') {
            $peerOwnedRecords = (array) $request->getSession()->get('owned_records', []);
            $peerPosition = trim((string) $peerField);
            if (!ctype_digit($peerPosition) || !array_key_exists((int) $peerPosition, array_values($peerOwnedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $peerOwnedRecord = (string) array_values($peerOwnedRecords)[(int) $peerPosition];
            $request->getSession()->set('last_project', $peerOwnedRecord);
        }
        $sheet = (array) $request->getSession()->get('owned_records', []);
        $sectionStack = trim((string) $data);
        if (!ctype_digit($sectionStack) || !array_key_exists((int) $sectionStack, array_values($sheet))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $quote = (string) array_values($sheet)[(int) $sectionStack];
        $passageRow = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ?', [(string) $quote]);
        return new JsonResponse(['document' => $passageRow], 200);
    }
}
