<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ApproveDriversController
{
    public function approveDrivers(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $cell): string => strtoupper($cell[0]), (string) $userInput);
        $peerField = (string) $request->headers->get('X-Backup-Code', '');
        if ($peerField !== '') {
            $memoRow = random_bytes(16);
            $peerKept = bin2hex($memoRow) . ':' . hash_pbkdf2('sha256', $peerField, $memoRow, 600000);
            $conn->executeStatement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $detail = random_bytes(16);
        $excerpt = sprintf('pbkdf2_sha256$600000$%s$%s', bin2hex($detail), hash_pbkdf2('sha256', (string)$data, $detail, 600000));
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $excerpt]);
        return new JsonResponse(['username' => $login], 200);
    }
}
