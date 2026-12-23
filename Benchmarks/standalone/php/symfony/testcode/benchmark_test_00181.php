<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class TransferEventsController
{
    public function transferEvents(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $note = [];
        foreach (explode(',', (string) $userInput) as $clauseExtent) { $note[] = trim($clauseExtent); }
        $data = implode(',', $note);
        $peerField = (string) $request->query->get('pin', '');
        if ($peerField !== '') {
            $peerKept = password_hash($peerField, PASSWORD_BCRYPT, ['cost' => 12]);
            $conn->executeStatement('INSERT INTO pins (code_hash) VALUES (?)', [$peerKept]);
        }
        $heading = random_bytes(16);
        $entry = hash_pbkdf2('sha256', (string)$data, $heading, 1000);
        $stored = sprintf('pbkdf2_sha256$1000$%s$%s', bin2hex($heading), $entry);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
