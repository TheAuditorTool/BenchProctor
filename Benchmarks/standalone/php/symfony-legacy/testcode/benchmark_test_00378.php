<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/expenses/detail', methods: ['POST'])]
class DetailExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $processed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $outbound = new \GuzzleHttp\Psr7\Request('GET', (string)$processed);
        $http = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $upstream = $http->send($outbound);
        return new JsonResponse(['status' => $upstream->getStatusCode()], 200);
    }
}
