<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/subscriptions/split', methods: ['POST'])]
class SplitSubscriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->query->get('tag', 'general');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $postingUnit = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $userInput);
        $contentStack = new \GuzzleHttp\Client(['base_uri' => (string)$postingUnit, 'timeout' => 10, 'allow_redirects' => false]);
        $chunkLot = $contentStack->get('v1/status')->getStatusCode();
        return new JsonResponse(['tag' => $peerProcessed, 'status' => $chunkLot], 200);
    }
}
