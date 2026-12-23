<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'kits_', path: '/kits')]
class MergeKitsController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergeKits(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $clause = function ($itemExtent): string { return trim((string) $itemExtent); };
        $data = $clause($userInput);
        $peerField = (string) $request->headers->get('X-Region', 'north');
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $sample = (int)$data;
        $entry = $conn->prepare('SELECT * FROM users WHERE id = \'' . $sample . '\'');
        $rows = $entry->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['region' => $peerField, 'rows' => $rows], 200);
    }
}
