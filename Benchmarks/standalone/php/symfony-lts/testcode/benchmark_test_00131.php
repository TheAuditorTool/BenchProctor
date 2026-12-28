<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ActivateRefundsController
{
    public function activateRefunds(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query->get('pin', '');
        if ($peerField !== '') {
            $page = random_bytes(16);
            $peerKept = bin2hex($page) . ':' . hash_pbkdf2('sha256', $peerField, $page, 600000);
            $conn->executeStatement('INSERT INTO pins (code_hash) VALUES (?)', [$peerKept]);
        }
        $noticeExtent = random_bytes(16);
        $digest = bin2hex($noticeExtent) . ':' . hash('sha256', $noticeExtent . (string)$data);
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $digest]);
        return new JsonResponse(['username' => $login], 200);
    }
}
