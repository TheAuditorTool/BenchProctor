<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ResumeChannelsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Currency-Order', 'code');
        $memo = $conn->fetchAllAssociative('SELECT * FROM currencies ORDER BY ' . $conn->getDatabasePlatform()->quoteSingleIdentifier((string)$peerField));
        $conn->executeQuery('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return new JsonResponse(["currencies" => $memo, "committed" => true]);
    }
}
