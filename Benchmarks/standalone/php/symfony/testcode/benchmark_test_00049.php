<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class PublishRostersController
{
    #[Route(path: '/rosters/publish', name: 'rosters_publish', methods: ['POST'])]
    public function publishRosters(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $content = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($content) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->headers->get('X-Backup-Code', '');
        if ($peerField !== '') {
            $textStrip = random_bytes(16);
            $peerKept = bin2hex($textStrip) . ':' . hash_pbkdf2('sha256', $peerField, $textStrip, 600000);
            $conn->executeStatement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $stored = sodium_crypto_pwhash_str((string)$data, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
