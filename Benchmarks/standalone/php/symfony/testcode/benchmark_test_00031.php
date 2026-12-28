<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class DuplicatePackagesController
{
    public function duplicatePackages(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $slotCard = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ? AND owner = ?', [(string) $data, $request->getSession()->get('user', '')]);
        return new JsonResponse(['document' => $slotCard], 200);
    }
}
