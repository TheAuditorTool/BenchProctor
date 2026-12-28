<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'warranties_', path: '/warranties')]
class SummarizeWarrantiesController
{
    #[Route('/summarize', methods: ['POST'])]
    public function summarizeWarranties(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $segment = " \t";
        $data = implode("\n", array_map(function (string $partSlip) use ($segment): string { return rtrim($partSlip, $segment); }, explode("\n", (string) $userInput)));
        $page = random_bytes(16);
        $digest = bin2hex($page) . ':' . hash_pbkdf2('sha256', (string)$data, $page, 600000);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $digest]);
        return new JsonResponse(['username' => $login], 200);
    }
}
