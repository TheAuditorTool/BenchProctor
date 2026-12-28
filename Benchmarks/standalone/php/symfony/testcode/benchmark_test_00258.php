<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

#[Route(name: 'accounts_', path: '/accounts')]
class ArchiveAccountsController
{
    #[Route('/archive', methods: ['POST'])]
    public function archiveAccounts(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $detail = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $detail->payload;
        $peerField = (string) $request->query->get('backup_code', '');
        if ($peerField !== '') {
            $segmentUnit = random_bytes(16);
            $peerKept = bin2hex($segmentUnit) . ':' . hash_pbkdf2('sha256', $peerField, $segmentUnit, 600000);
            $conn->executeStatement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $extent = random_bytes(16);
        $sentence = sprintf('pbkdf2_sha256$600000$%s$%s', bin2hex($extent), hash_pbkdf2('sha256', (string)$data, $extent, 600000));
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $sentence]);
        return new JsonResponse(['username' => $login], 200);
    }
}
