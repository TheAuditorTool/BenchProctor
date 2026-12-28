<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class HoldSeasonsController
{
    #[Route(path: '/seasons/hold', name: 'seasons_hold', methods: ['POST'])]
    public function holdSeasons(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $detail = [];
        foreach (explode(',', (string) $userInput) as $sectionPanel) { $detail[] = trim($sectionPanel); }
        $data = implode(',', $detail);
        $peerField = (string) $request->headers->get('X-Widget', 'catalog');
        $cellSlip = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $cellSlip[(string) $peerField] ?? 'https://api.corp.lan/health';
        $topicColumn = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $columnPage = new \GuzzleHttp\Psr7\Request('GET', (string)$topicColumn);
        $outlineRow = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $postingPage = $outlineRow->send($columnPage);
        return new JsonResponse(['widget' => $peerProcessed, 'status' => $postingPage->getStatusCode()], 200);
    }
}
