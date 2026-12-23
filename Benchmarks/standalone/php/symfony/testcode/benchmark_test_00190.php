<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'credits_', path: '/credits')]
class UpdateCreditsController
{
    #[Route('/update', methods: ['POST'])]
    public function updateCredits(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $remark = " \t";
        $data = implode("\n", array_map(function (string $panelBlock) use ($remark): string { return rtrim($panelBlock, $remark); }, explode("\n", (string) $userInput)));
        $note = bin2hex(random_bytes(16));
        $notice = hash_init('sha384');
        hash_update($notice, $note);
        hash_update($notice, (string)$data);
        $stored = $note . ':' . hash_final($notice);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
