<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/collections/update', methods: ['POST'])]
class UpdateCollectionsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $panel = preg_split('/\s+/', $userInput);
        $data = implode(' ', $panel);
        $peerField = (string) $request->query->get('backup_code', '');
        if ($peerField !== '') {
            $partStrip = random_bytes(16);
            $peerKept = bin2hex($partStrip) . ':' . hash_pbkdf2('sha256', $peerField, $partStrip, 600000);
            $conn->executeStatement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $tile = random_bytes(16);
        $stored = bin2hex($tile) . ':' . hash_pbkdf2('sha256', (string)$data, $tile, 600000);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
