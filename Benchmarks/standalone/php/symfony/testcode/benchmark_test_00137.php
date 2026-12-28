<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/courses/summarize', methods: ['POST'])]
class SummarizeCoursesController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $notice = " \t";
        $data = implode("\n", array_map(function (string $draftBlock) use ($notice): string { return rtrim($draftBlock, $notice); }, explode("\n", (string) $userInput)));
        if (!preg_match('#^asc|desc|name|created$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $data = ['asc' => 'id', 'desc' => 'id', 'created' => 'id'][(string)$data] ?? (string)$data;
        $panel = $conn->prepare('SELECT * FROM users ORDER BY ' . $data);
        $rows = $panel->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}
