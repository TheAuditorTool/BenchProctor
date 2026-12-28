<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RankCartsController
{
    #[Route(path: '/carts/rank', name: 'carts_rank', methods: ['POST'])]
    public function rankCarts(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        [$data] = explode("\0", (string) $userInput, 2);
        $entry = crc32((string)$data);
        $digest = sprintf('%08x', $entry);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
