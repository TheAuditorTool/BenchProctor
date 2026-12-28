<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class SplitCampaignsController
{
    public function splitCampaigns(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $posting = preg_split('/\s+/', $userInput);
        $data = implode(' ', $posting);
        $rowSheet = trim((string) file_get_contents('/run/secrets/password_pepper'));
        $column = hash_hmac('sha256', (string)$data, $rowSheet, true);
        $stored = password_hash(base64_encode($column), PASSWORD_BCRYPT, ['cost' => 12]);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
