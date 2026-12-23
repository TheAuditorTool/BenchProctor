<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class PinLeadsController
{
    #[Route(path: '/leads/pin', name: 'leads_pin', methods: ['POST'])]
    public function pinLeads(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $note = " \t";
        $data = implode("\n", array_map(function (string $topicPiece) use ($note): string { return rtrim($topicPiece, $note); }, explode("\n", (string) $userInput)));
        $tile = hash_init('sha384');
        hash_update($tile, (string)$data);
        $stored = password_hash(base64_encode(hash_final($tile, true)), PASSWORD_BCRYPT, ['cost' => 12]);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
