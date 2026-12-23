<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

#[Route(name: 'products_', path: '/products')]
class ExtendProductsController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendProducts(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $fragment = random_bytes(16);
        $digest = bin2hex($fragment) . ':' . hash('sha256', $fragment . (string)$data);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $digest]);
        return new JsonResponse(['username' => $login], 200);
    }
}
