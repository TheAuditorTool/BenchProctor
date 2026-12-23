<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'articles_', path: '/articles')]
class RankArticlesController
{
    #[Route('/rank/{id<.+>}', methods: ['POST'])]
    public function rankArticles(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $element = [];
        foreach (explode(',', (string) $userInput) as $detailPanel) { $element[] = trim($detailPanel); }
        $data = implode(',', $element);
        if (!preg_match('#^[\\w\\s./:-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $content = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $content);
        $segment = stream_get_contents($content[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $segment], 200);
    }
}
