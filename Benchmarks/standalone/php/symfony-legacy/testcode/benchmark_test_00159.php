<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'dispatches_', path: '/dispatches')]
class TrackDispatchesController
{
    #[Route('/track', methods: ['POST'])]
    public function trackDispatches(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $card = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $card->payload;
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$data);
        $price = $item?->getAttribute('price') ?? '';
        return new JsonResponse(['price' => $price], 200);
    }
}
