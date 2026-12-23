<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class CloseParcelsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $note = [];
        foreach (explode(',', (string) $userInput) as $subjectUnit) { $note[] = trim($subjectUnit); }
        $data = implode(',', $note);
        $entry = trim((string) file_get_contents('/run/secrets/password_pepper'));
        $notice = hash_hmac('sha256', (string)$data, $entry, true);
        $stored = bin2hex($notice);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
