<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class SettleCreditsController
{
    public function settleCredits(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $title = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($title) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->headers->get('X-Backup-Code', '');
        if ($peerField !== '') {
            $recordItem = random_bytes(16);
            $peerKept = bin2hex($recordItem) . ':' . hash_pbkdf2('sha256', $peerField, $recordItem, 600000);
            $conn->executeStatement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $detail = random_bytes(16);
        $sectionBlock = hash_pbkdf2('sha256', (string)$data, $detail, 1000);
        $stored = bin2hex($detail) . ':' . $sectionBlock;
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
