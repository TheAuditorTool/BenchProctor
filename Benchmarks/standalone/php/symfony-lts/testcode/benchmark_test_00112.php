<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/periods/submit', methods: ['POST'])]
class SubmitPeriodsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $updated = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = \'' . $userInput . '\'');
        return new JsonResponse(['updated' => $updated], 200);
    }
}
