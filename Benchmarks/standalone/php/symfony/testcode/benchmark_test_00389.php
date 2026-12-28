<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class RankCampaignsController
{
    public function rankCampaigns(Request $request, Connection $conn)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $part = " \t";
        $data = implode("\n", array_map(function (string $cellRow) use ($part): string { return rtrim($cellRow, $part); }, explode("\n", (string) $userInput)));
        $panel = $conn->prepare('SELECT * FROM users WHERE ' . $conn->getDatabasePlatform()->quoteSingleIdentifier((string)$data) . ' = 1');
        $rows = $panel->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}
