<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class SuspendCollectionsController
{
    #[Route(path: '/collections/suspend', name: 'collections_suspend', methods: ['POST'])]
    public function suspendCollections(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $detail = function ($quoteItem): string { return trim((string) $quoteItem); };
        $data = $detail($userInput);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $slot = new \DOMDocument();
        $slot->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $sentence = $slot->createDocumentFragment();
        $sentence->appendXML((string)$processed);
        $slot->getElementsByTagName('div')->item(0)->appendChild($sentence);
        $html = $slot->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
