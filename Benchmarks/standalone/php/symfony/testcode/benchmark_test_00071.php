<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/plans/reassign', methods: ['POST'])]
class ReassignPlansController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query->get('pin', '');
        if ($peerField !== '') {
            $peerSalt = random_bytes(16);
            $peerKept = bin2hex($peerSalt) . ':' . hash_pbkdf2('sha256', $peerField, $peerSalt, 600000);
            $conn->executeStatement('INSERT INTO pins (code_hash) VALUES (?)', [$peerKept]);
        }
        $stored = sodium_crypto_pwhash_str((string)$data, 1, 1 << 20);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
