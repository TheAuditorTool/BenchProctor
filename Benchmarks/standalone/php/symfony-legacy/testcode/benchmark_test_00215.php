<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'listings_', path: '/listings')]
class DetailListingsController
{
    #[Route('/detail', methods: ['POST'])]
    public function detailListings(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $slot = function ($listingSlip): string { return trim((string) $listingSlip); };
        $data = $slot($userInput);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $element = new \DOMDocument();
        $element->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $title = $element->createDocumentFragment();
        $title->appendXML((string)$data);
        $element->getElementsByTagName('div')->item(0)->appendChild($title);
        $html = $element->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
