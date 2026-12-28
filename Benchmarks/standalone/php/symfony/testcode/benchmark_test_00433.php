<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class PinLocationsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $title = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $title->payload;
        $peerField = (string) $request->query->get('backup_code', '');
        if ($peerField !== '') {
            $pageLine = random_bytes(16);
            $peerKept = bin2hex($pageLine) . ':' . hash_pbkdf2('sha256', $peerField, $pageLine, 600000);
            $conn->executeStatement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $pieceSlip = random_bytes(16);
        $summaryColumn = bin2hex($pieceSlip) . ':' . hash('sha256', $pieceSlip . (string)$data);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $summaryColumn]);
        return new JsonResponse(['username' => $login], 200);
    }
}
