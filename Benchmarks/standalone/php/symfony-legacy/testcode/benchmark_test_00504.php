<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class EstimateCollectionsController
{
    #[Route(path: '/collections/estimate', name: 'collections_estimate', methods: ['POST'])]
    public function estimateCollections(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $card): string => strtoupper($card[0]), (string) $userInput);
        $quantities = array_map('intval', explode(',', (string) $data));
        $quoteGroup = (float) array_sum($quantities) * 1999;
        if (abs($quoteGroup) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $orderTotal = (int) $quoteGroup;
        return new JsonResponse(['order_total_cents' => $orderTotal], 200);
    }
}
