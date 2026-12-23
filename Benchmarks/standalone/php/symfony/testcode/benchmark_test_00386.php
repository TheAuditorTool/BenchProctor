<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

#[Route(name: 'deposits_', path: '/deposits')]
class ShowDepositsController
{
    #[Route('/show', methods: ['POST'])]
    public function showDeposits(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $conn->getNativeConnection()->exec('UPDATE users SET locked = 0 WHERE name = \'' . (string)$data . '\'; ANALYZE users;');
        return new JsonResponse(['refreshed' => true], 200);
    }
}
