<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class CancelFacilitiesController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $page = " \t";
        $data = implode("\n", array_map(function (string $panelGroup) use ($page): string { return rtrim($panelGroup, $page); }, explode("\n", (string) $userInput)));
        $panel = random_bytes(16);
        $digest = bin2hex($panel) . ':' . hash('sha256', $panel . (string)$data);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $digest]);
        return new JsonResponse(['username' => $login], 200);
    }
}
