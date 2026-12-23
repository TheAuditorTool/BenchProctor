<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

class ReconcileTransfersController
{
    #[Route(path: '/transfers/reconcile', name: 'transfers_reconcile', methods: ['POST'])]
    public function reconcileTransfers(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $panel = " \t";
        $data = implode("\n", array_map(function (string $pageBlock) use ($panel): string { return rtrim($pageBlock, $panel); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('pin', '');
        if ($peerField !== '') {
            $detail = random_bytes(16);
            $peerKept = bin2hex($detail) . ':' . hash_pbkdf2('sha256', $peerField, $detail, 600000);
            $conn->executeStatement('INSERT INTO pins (code_hash) VALUES (?)', [$peerKept]);
        }
        $stored = sodium_crypto_pwhash_str((string)$data, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
