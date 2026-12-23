<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RankReturnsController
{
    #[Route(path: '/returns/rank', name: 'returns_rank', methods: ['POST'])]
    public function rankReturns(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = vsprintf('%1$s', [$userInput]);
        $caption = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $cardPage = new \GuzzleHttp\Client(['base_uri' => (string)$caption, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $cardPage->get('v1/status')->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
