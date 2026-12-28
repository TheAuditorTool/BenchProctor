<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/forecasts/hold', methods: ['POST'])]
class HoldForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        preg_match('/\A(.*)\z/s', (string) $userInput, $column);
        $data = $column[1];
        $passageBlock = new \phpseclib4\Crypt\Hash('sha256');
        $digest = bin2hex($passageBlock->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
