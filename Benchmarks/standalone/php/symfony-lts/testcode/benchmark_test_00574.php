<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class DuplicateBookingsController
{
    public function duplicateBookings(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $cell = " \t";
        $data = implode("\n", array_map(function (string $fieldSlip) use ($cell): string { return rtrim($fieldSlip, $cell); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('pin', '');
        if ($peerField !== '') {
            $panel = random_bytes(16);
            $peerKept = bin2hex($panel) . ':' . hash_pbkdf2('sha256', $peerField, $panel, 600000);
            $conn->executeStatement('INSERT INTO pins (code_hash) VALUES (?)', [$peerKept]);
        }
        $element = random_bytes(16);
        $detail = hash_pbkdf2('sha256', (string)$data, $element, 1000);
        $stored = sprintf('pbkdf2_sha256$1000$%s$%s', bin2hex($element), $detail);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
