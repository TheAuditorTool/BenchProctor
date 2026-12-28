<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'quotes_', path: '/quotes')]
class RankQuotesController
{
    #[Route('/rank/{id<.+>}', methods: ['POST'])]
    public function rankQuotes(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $notice): string => strtoupper($notice[0]), (string) $userInput);
        $peerField = (string) $request->headers->get('X-Currency-Order', 'code');
        $panelEntry = $conn->fetchAllAssociative('SELECT * FROM currencies ORDER BY ' . $conn->getDatabasePlatform()->quoteSingleIdentifier((string)$peerField));
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $rows = $conn->createQueryBuilder()->select('*')->from('users')->where('id = \'' . $data . '\'')->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['currencies' => $panelEntry, 'rows' => $rows], 200);
    }
}
