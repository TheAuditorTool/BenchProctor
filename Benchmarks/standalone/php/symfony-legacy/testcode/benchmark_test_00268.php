<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class RankBatchesController
{
    #[Route(path: '/batches/rank', name: 'batches_rank', methods: ['POST'])]
    public function rankBatches(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $digest = hash('md5', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
