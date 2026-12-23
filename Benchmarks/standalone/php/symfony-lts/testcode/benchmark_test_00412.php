<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/leases/detail', methods: ['POST'])]
class DetailLeasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $snapshot = new \DOMDocument();
        $snapshot->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $captionTile = $snapshot->createDocumentFragment();
        $captionTile->appendChild($snapshot->createTextNode((string)$data));
        $snapshot->getElementsByTagName('div')->item(0)->appendChild($captionTile);
        $html = $snapshot->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
