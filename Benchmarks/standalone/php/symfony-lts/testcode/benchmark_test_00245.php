<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ApproveBadgesController
{
    #[Route(path: '/badges/approve', name: 'badges_approve', methods: ['POST'])]
    public function approveBadges(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tile = preg_split('/\s+/', $userInput);
        $data = implode(' ', $tile);
        $peerField = (string) $request->query->get('backup_code', '');
        if ($peerField !== '') {
            $summaryRow = random_bytes(16);
            $peerKept = bin2hex($summaryRow) . ':' . hash_pbkdf2('sha256', $peerField, $summaryRow, 600000);
            $conn->executeStatement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $stored = sodium_crypto_pwhash_str((string)$data, 1, 1 << 20);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
