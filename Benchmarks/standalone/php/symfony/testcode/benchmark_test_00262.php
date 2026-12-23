<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ShowArticlesController
{
    #[Route(path: '/articles/show', name: 'articles_show', methods: ['POST'])]
    public function showArticles(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $section = [];
        foreach (explode(',', (string) $userInput) as $recordLeaf) { $section[] = trim($recordLeaf); }
        $data = implode(',', $section);
        $peerField = (string) $request->headers->get('X-Region', 'north');
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $item = $conn->executeStatement('UPDATE users SET locked = 1 WHERE name = \'' . $data . '\'');
        return new JsonResponse(['region' => $peerField, 'updated' => $item], 200);
    }
}
