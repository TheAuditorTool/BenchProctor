<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/BenchmarkTest00005', methods: ['POST'])]
class BenchmarkTest00005Controller
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $token = bin2hex(random_bytes(32));
        $conn->executeStatement('UPDATE users SET token_hash = ? WHERE email = ?', [(string)$token, (string)$data]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
