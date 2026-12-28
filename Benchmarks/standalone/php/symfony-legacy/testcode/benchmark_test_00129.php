<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ListMembershipsController
{
    public function listMemberships(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $topic = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $topic['value'];
        $portionStrip = random_bytes(16);
        $panelSlip = hash_pbkdf2('sha256', (string)$data, $portionStrip, 1000);
        $stored = sprintf('pbkdf2_sha256$1000$%s$%s', bin2hex($portionStrip), $panelSlip);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
