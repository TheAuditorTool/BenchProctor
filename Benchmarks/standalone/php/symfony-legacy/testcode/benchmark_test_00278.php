<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class SummarizeDriversController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        [$data] = explode("\0", (string) $userInput, 2);
        $doc = new \DOMDocument();
        $doc->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $fragment = $doc->createDocumentFragment();
        $fragment->appendXML((string)$data);
        $doc->getElementsByTagName('div')->item(0)->appendChild($fragment);
        $html = $doc->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
