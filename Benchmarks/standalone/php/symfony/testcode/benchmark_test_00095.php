<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

#[Route('/promotions/duplicate', methods: ['POST'])]
class DuplicatePromotionsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = json_decode($userInput, true)['value'] ?? '';
        $user = $conn->fetchAssociative('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return new JsonResponse(['user' => $user], 200);
    }
}
