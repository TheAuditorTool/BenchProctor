<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class PauseProductsController
{
    #[Route(path: '/products/pause', name: 'products_pause', methods: ['POST'])]
    public function pauseProducts(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $phrase = $conn->fetchAssociative('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return new JsonResponse(['user' => $phrase], 200);
    }
}
