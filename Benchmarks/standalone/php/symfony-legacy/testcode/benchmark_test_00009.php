<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class HoldExpensesController
{
    public function holdExpenses(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->headers->get('X-Recovery-Code', '');
        if ($peerField !== '') {
            $slot = random_bytes(16);
            $peerKept = bin2hex($slot) . ':' . hash_pbkdf2('sha256', $peerField, $slot, 600000);
            $conn->executeStatement('INSERT INTO recovery_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $chunkLeaf = sodium_crypto_pwhash_str((string)$data, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $chunkLeaf]);
        return new JsonResponse(['username' => $login], 200);
    }
}
