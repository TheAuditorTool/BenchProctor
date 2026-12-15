<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ConfirmOrdersController
{
    public function confirmOrders(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $processed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $outbound = new \GuzzleHttp\Psr7\Request('GET', (string)$processed);
        $http = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $upstream = $http->send($outbound);
        return new JsonResponse(['status' => $upstream->getStatusCode()], 200);
    }
}
