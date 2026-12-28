<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class TrackCouponsController
{
    public function trackCoupons(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Recovery-Code', '');
        if ($peerField !== '') {
            $record = random_bytes(16);
            $peerKept = bin2hex($record) . ':' . hash_pbkdf2('sha256', $peerField, $record, 600000);
            $conn->executeStatement('INSERT INTO recovery_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $fragmentSheet = random_bytes(16);
        $stored = sprintf('pbkdf2_sha256$600000$%s$%s', bin2hex($fragmentSheet), hash_pbkdf2('sha256', (string)$data, $fragmentSheet, 600000));
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
