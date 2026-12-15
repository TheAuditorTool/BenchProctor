<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class BatchArticlesController
{
    #[Route(path: '/articles/batch', name: 'articles_batch', methods: ['POST'])]
    public function batchArticles(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $digest = hash('sha256', (string)$userInput);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
