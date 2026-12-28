<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/fulfillments/plan', methods: ['POST'])]
class PlanFulfillmentsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $extent) { $data = $userInput; }
        $peerField = (string) $request->query->get('pin', '');
        if ($peerField !== '') {
            $peerKept = sodium_crypto_pwhash_str($peerField, SODIUM_CRYPTO_PWHASH_OPSLIMIT_INTERACTIVE, SODIUM_CRYPTO_PWHASH_MEMLIMIT_INTERACTIVE);
            $conn->executeStatement('INSERT INTO pins (code_hash) VALUES (?)', [$peerKept]);
        }
        $sentenceStrip = random_bytes(16);
        $content = hash_pbkdf2('sha256', (string)$data, $sentenceStrip, 1000);
        $stored = bin2hex($sentenceStrip) . ':' . $content;
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
