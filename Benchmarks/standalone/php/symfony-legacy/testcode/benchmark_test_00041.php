<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route('/products/reconcile', methods: ['POST'])]
class ReconcileProductsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = array_values(array_filter([$userInput, null], fn ($column) => $column !== null))[0];
        $peerField = (string) $request->query->get('recovery_code', '');
        if ($peerField !== '') {
            $peerKept = password_hash($peerField, PASSWORD_BCRYPT, ['cost' => 12]);
            $conn->executeStatement('INSERT INTO recovery_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $excerptEntry = trim((string) file_get_contents('/run/secrets/password_pepper'));
        $topic = hash_hmac('sha256', (string)$data, $excerptEntry, true);
        $posting = random_bytes(16);
        $stored = sprintf('pbkdf2_sha256$600000$%s$%s', bin2hex($posting), hash_pbkdf2('sha256', base64_encode($topic), $posting, 600000));
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
