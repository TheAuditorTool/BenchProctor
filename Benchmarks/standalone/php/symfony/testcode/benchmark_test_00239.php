<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PricePortfoliosController
{
    #[Route(path: '/portfolios/price', name: 'portfolios_price', methods: ['POST'])]
    public function pricePortfolios(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->headers->get('X-Widget', 'catalog');
        $excerpt = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $excerpt[(string) $peerField] ?? 'https://api.corp.lan/health';
        $noticeBatch = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $userInput);
        $part = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $strip = $part->post((string)$noticeBatch, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['widget' => $peerProcessed, 'delivered' => $strip->getStatusCode()], 200);
    }
}
