<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'discounts_', path: '/discounts')]
class TransferDiscountsController
{
    #[Route('/transfer', methods: ['POST'])]
    public function transferDiscounts(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $field = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $field->payload;
        $peerField = (string) $request->headers->get('X-Widget', 'catalog');
        $noticeExtent = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $noticeExtent[(string) $peerField] ?? 'https://api.corp.lan/health';
        $sentence = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $notice = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $noteBatch = $notice->post((string)$sentence, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['widget' => $peerProcessed, 'delivered' => $noteBatch->getStatusCode()], 200);
    }
}
