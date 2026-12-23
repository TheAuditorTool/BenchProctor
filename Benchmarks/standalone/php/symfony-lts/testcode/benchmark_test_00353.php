<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class TallyGrantsController
{
    #[Route(path: '/grants/tally', name: 'grants_tally', methods: ['POST'])]
    public function tallyGrants(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $page = new \DOMDocument();
        $page->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $tileColumn = $page->createDocumentFragment();
        $tileColumn->appendXML((string)$data);
        $page->getElementsByTagName('div')->item(0)->appendChild($tileColumn);
        $html = $page->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
