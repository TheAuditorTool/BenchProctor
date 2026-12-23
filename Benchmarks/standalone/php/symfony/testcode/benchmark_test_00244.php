<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class CreateProgramsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $panel): string => strtoupper($panel[0]), (string) $userInput);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $recordLeaf = new \DOMDocument();
        $recordLeaf->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $note = $recordLeaf->createDocumentFragment();
        $note->appendXML((string)$processed);
        $recordLeaf->getElementsByTagName('div')->item(0)->appendChild($note);
        $html = $recordLeaf->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
