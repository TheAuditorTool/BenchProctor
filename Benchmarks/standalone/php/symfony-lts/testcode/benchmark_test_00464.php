<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'terms_', path: '/terms')]
class RestoreTermsController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreTerms(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $_coerced = (int)$data;
        $parsedId = $_coerced;
        $user = $conn->fetchAssociative('SELECT * FROM users WHERE id = \'' . $parsedId . '\'');
        return new JsonResponse(['user' => $user], 200);
    }
}
