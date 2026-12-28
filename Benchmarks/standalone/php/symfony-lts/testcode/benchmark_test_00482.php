<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class PublishTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $peerField = (string) $request->query->get('tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_tag', $peerField);
        $processed = \Parsedown::instance()->setSafeMode(true)->text($userInput);
        $sheet = new \DOMDocument();
        $sheet->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $tileStack = $sheet->createDocumentFragment();
        $tileStack->appendXML((string)$processed);
        $sheet->getElementsByTagName('div')->item(0)->appendChild($tileStack);
        $html = $sheet->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
