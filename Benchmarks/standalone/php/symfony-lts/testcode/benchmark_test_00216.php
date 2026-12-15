<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class ArchiveBranchesController
{
    #[Route(path: '/branches/archive', name: 'branches_archive', methods: ['POST'])]
    public function archiveBranches(Request $request, Connection $conn)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $ownedRecords = (array) $request->getSession()->get('owned_records', []);
        $position = trim((string) $data);
        if (!ctype_digit($position) || !array_key_exists((int) $position, array_values($ownedRecords))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $ownedRecord = (string) array_values($ownedRecords)[(int) $position];
        $document = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ?', [(string) $ownedRecord]);
        return new JsonResponse(['document' => $document], 200);
    }
}
