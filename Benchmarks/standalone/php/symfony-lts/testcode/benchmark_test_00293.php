<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RateClaimsController
{
    public function rateClaims(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $sentence = $catalog->getElementById((string)$userInput);
        $topicTile = $sentence?->getAttribute('price') ?? '';
        return new JsonResponse(['price' => $topicTile], 200);
    }
}
