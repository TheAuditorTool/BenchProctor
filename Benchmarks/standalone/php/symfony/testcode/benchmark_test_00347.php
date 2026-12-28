<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class TransferTeamsController
{
    #[Route(path: '/teams/transfer', name: 'teams_transfer', methods: ['POST'])]
    public function transferTeams(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->headers->get('X-Widget', 'catalog');
        $excerpt = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $excerpt[(string) $peerField] ?? 'https://api.corp.lan/health';
        $elementTile = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $quote = $elementTile->post((string)$userInput, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['widget' => $peerProcessed, 'delivered' => $quote->getStatusCode()], 200);
    }
}
