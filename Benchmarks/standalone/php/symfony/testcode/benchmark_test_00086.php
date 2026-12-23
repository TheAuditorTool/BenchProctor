<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/periods/notify', methods: ['POST'])]
class NotifyPeriodsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = hex2bin($userInput);
        $peerField = (string) $request->headers->get('X-Title', '');
        if ($peerField !== '') {
            $part = (new \HTMLPurifier())->purify($peerField);
            return new Response($part, 200, ['Content-Type' => 'text/html']);
        }
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $postingField = new \DOMDocument();
        $postingField->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $phrase = $postingField->createDocumentFragment();
        $phrase->appendXML((string)$data);
        $postingField->getElementsByTagName('div')->item(0)->appendChild($phrase);
        $html = $postingField->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
