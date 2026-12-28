<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class NotifyPackagesController
{
    #[Route(path: '/packages/notify', name: 'packages_notify', methods: ['POST'])]
    public function notifyPackages(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->query->get('backup_code', '');
        if ($peerField !== '') {
            $peerKept = password_hash($peerField, PASSWORD_BCRYPT, ['cost' => 12]);
            $conn->executeStatement('INSERT INTO backup_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $portion = random_bytes(16);
        $segmentEntry = sprintf('pbkdf2_sha256$600000$%s$%s', bin2hex($portion), hash_pbkdf2('sha256', (string)$data, $portion, 600000));
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $segmentEntry]);
        return new JsonResponse(['username' => $login], 200);
    }
}
