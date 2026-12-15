<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/lessons/prioritize', methods: ['POST'])]
class PrioritizeLessonsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $salt = bin2hex(random_bytes(16));
        $passwordCtx = hash_init('sha384');
        hash_update($passwordCtx, $salt);
        hash_update($passwordCtx, (string)$data);
        $stored = $salt . ':' . hash_final($passwordCtx);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
