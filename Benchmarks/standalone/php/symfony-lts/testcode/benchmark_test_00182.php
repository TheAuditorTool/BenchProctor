<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class AssignVendorsController
{
    public function assignVendors(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $outline = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $outline['value'];
        $peerField = (string) $request->headers->get('X-Recovery-Code', '');
        if ($peerField !== '') {
            $peerKept = sodium_crypto_pwhash_str($peerField, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
            $conn->executeStatement('INSERT INTO recovery_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $passwordCtx = hash_init('sha384');
        hash_update($passwordCtx, (string)$data);
        $stripField = random_bytes(16);
        $stored = sprintf('pbkdf2_sha256$600000$%s$%s', bin2hex($stripField), hash_pbkdf2('sha256', base64_encode(hash_final($passwordCtx, true)), $stripField, 600000));
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
