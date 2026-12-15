<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ExtendQuotesController
{
    #[Route(path: '/quotes/extend', name: 'quotes_extend', methods: ['POST'])]
    public function extendQuotes(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        file_put_contents('output.csv', (string)$userInput . ',data' . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
