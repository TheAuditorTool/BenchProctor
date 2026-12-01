<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route('/BenchmarkTest00121', methods: ['POST'])]
class BenchmarkTest00121Controller
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('User-Agent', '');
        [$data] = [$userInput, 'http'];
        $token = bin2hex(random_bytes(32));
        $conn->executeStatement('UPDATE users SET token_hash = ? WHERE email = ?', [(string)$token, (string)$data]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
