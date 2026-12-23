<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'tasks_', path: '/tasks')]
class SubmitTasksController
{
    #[Route('/submit', methods: ['POST'])]
    public function submitTasks(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $remark = [];
        foreach (explode(',', (string) $userInput) as $passageCard) { $remark[] = trim($passageCard); }
        $data = implode(',', $remark);
        $peerField = (string) $request->query->get('pin', '');
        if ($peerField !== '') {
            $peerKept = password_hash($peerField, PASSWORD_BCRYPT, ['cost' => 12]);
            $conn->executeStatement('INSERT INTO pins (code_hash) VALUES (?)', [$peerKept]);
        }
        $stored = sodium_crypto_pwhash_str((string)$data, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
