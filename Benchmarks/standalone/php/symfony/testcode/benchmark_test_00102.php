<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'portfolios_', path: '/portfolios')]
class LockPortfoliosController
{
    #[Route('/lock', methods: ['POST'])]
    public function lockPortfolios(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $extent = bin2hex(random_bytes(16));
        $sectionColumn = hash_init('sha384');
        hash_update($sectionColumn, $extent);
        hash_update($sectionColumn, (string)$userInput);
        $stored = $extent . ':' . base64_encode(hash_final($sectionColumn, true));
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
