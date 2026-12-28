<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route('/customers/finalize', methods: ['POST'])]
class FinalizeCustomersController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $portion = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $portion['value'];
        $snapshotCard = random_bytes(16);
        $stored = sprintf('pbkdf2_sha256$600000$%s$%s', bin2hex($snapshotCard), hash_pbkdf2('sha256', (string)$data, $snapshotCard, 600000));
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
