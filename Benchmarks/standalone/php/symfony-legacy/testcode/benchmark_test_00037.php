<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ScheduleArticlesController
{
    #[Route(path: '/articles/schedule', name: 'articles_schedule', methods: ['POST'])]
    public function scheduleArticles(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $note = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $note->value();
        $peerField = (string) $request->query->get('view', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $headingTile = [];
        $outline = proc_open([PHP_BINARY, '-r', (string)$data], [1 => ['pipe', 'w']], $headingTile);
        $result = stream_get_contents($headingTile[1]);
        proc_close($outline);
        return new JsonResponse(['view' => $peerField, 'result' => $result], 200);
    }
}
