<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class TransferAccountsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $caption = function ($contentRecord): string { return trim((string) $contentRecord); };
        $data = $caption($userInput);
        $content = trim((string) file_get_contents('/run/secrets/password_pepper'));
        $block = hash_hmac('sha256', (string)$data, $content, true);
        $sentence = random_bytes(16);
        $stored = bin2hex($sentence) . ':' . hash_pbkdf2('sha256', base64_encode($block), $sentence, 600000);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
