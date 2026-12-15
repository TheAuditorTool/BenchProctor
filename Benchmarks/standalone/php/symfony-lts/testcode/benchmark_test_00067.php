<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/parcels/assign', methods: ['POST'])]
class AssignParcelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $destinations = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $processed = $destinations[(string) $data] ?? 'https://api.corp.lan/health';
        $outbound = new \GuzzleHttp\Psr7\Request('GET', (string)$processed);
        $http = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $upstream = $http->send($outbound);
        return new JsonResponse(['status' => $upstream->getStatusCode()], 200);
    }
}
