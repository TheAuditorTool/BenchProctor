<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'reviews_', path: '/reviews')]
class HoldReviewsController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdReviews(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $paragraph = " \t";
        $data = implode("\n", array_map(function (string $slotLot) use ($paragraph): string { return rtrim($slotLot, $paragraph); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('unit', 'metric');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $request->getSession()->set('last_unit', $peerProcessed);
        $sheet = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $remark = $sheet[(string) $data] ?? 'https://api.corp.lan/health';
        $heading = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $itemField = $heading->post((string)$remark, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $itemField->getStatusCode()], 200);
    }
}
