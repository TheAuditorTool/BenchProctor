<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'registrations_', path: '/registrations')]
class LockRegistrationsController
{
    #[Route('/lock', methods: ['POST'])]
    public function lockRegistrations(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        $draft = new \DOMDocument();
        $draft->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $textPage = $draft->createDocumentFragment();
        $textPage->appendXML((string)$processed);
        $draft->getElementsByTagName('div')->item(0)->appendChild($textPage);
        $html = $draft->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
