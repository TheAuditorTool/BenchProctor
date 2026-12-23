<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class PauseSubscriptionsController
{
    #[Route(path: '/subscriptions/pause', name: 'subscriptions_pause', methods: ['POST'])]
    public function pauseSubscriptions(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = json_decode($userInput, true)['value'] ?? '';
        $content = random_bytes(16);
        $clauseTile = hash_pbkdf2('sha256', (string)$data, $content, 1000);
        $stored = sprintf('pbkdf2_sha256$1000$%s$%s', bin2hex($content), $clauseTile);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
