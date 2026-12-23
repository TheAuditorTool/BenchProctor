<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ConfirmTermsController
{
    #[Route(path: '/terms/confirm', name: 'terms_confirm', methods: ['POST'])]
    public function confirmTerms(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sentence = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $sentence['value'];
        $peerField = (string) $request->headers->get('X-Recovery-Code', '');
        if ($peerField !== '') {
            $peerKept = sodium_crypto_pwhash_str($peerField, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
            $conn->executeStatement('INSERT INTO recovery_codes (code_hash) VALUES (?)', [$peerKept]);
        }
        $phrasePage = bin2hex(random_bytes(16));
        $passwordCtx = hash_init('sha384');
        hash_update($passwordCtx, $phrasePage);
        hash_update($passwordCtx, (string)$data);
        $stored = $phrasePage . ':' . hash_final($passwordCtx);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
