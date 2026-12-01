<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/BenchmarkTest00036', methods: ['POST'])]
class BenchmarkTest00036Controller
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        $token = bin2hex(random_bytes(32));
        $conn->executeStatement('UPDATE users SET token_hash = ? WHERE email = ?', [(string)$token, (string)$userInput]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
